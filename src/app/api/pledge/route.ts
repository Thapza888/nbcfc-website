// POST /api/pledge
//
// Receives a pledge submission. Persists the row, recomputes totals, fires
// confirmation + office notification emails, returns the latest totals so the
// client can animate the barometers without a follow-up GET.
//
// Hard bans / soft fails:
//   • 400 — schema invalid (incl. honeypot tripped, where we still 200-success
//     to a bot to avoid feedback)
//   • 403 — the request originated from another site
//   • 429 — per-IP or per-email rate limit
//   • 503 — database unavailable
//
// There is no CAPTCHA on this endpoint. What stands in for it:
//   • the honeypot field (bots fill it, humans never see it)
//   • a same-origin check on the Origin header
//   • per-IP and per-email rate limits
//   • strict field validation with hard length and integer bounds
//   • a short duplicate window, so a double-tap cannot count twice
//
// That is a lower bar than a CAPTCHA, and it is deliberately not described as
// equivalent. A determined attacker can still add junk rows; the office deletes
// them from /admin/pledge, and `Wipe` clears test rows in one action.
//
// honeypot convention: a hidden field the bot fills. We return 200 with
// `{ignored:true}` so the bot doesn't learn anything — and the database
// does not get a fake row.

import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { prisma } from '../../../lib/prisma';
import { rateLimit } from '../../../lib/pledge/rateLimit';
import { getPublicTotals } from '../../../lib/pledge/totals';
import {
  isProjectId,
  isPledgeTerm,
  pledgeTotalCents,
  projectById,
  type PledgeTerm,
  type ProjectId,
} from '../../../lib/pledge/campaign';
import {
  sendOfficeNotificationEmail,
  sendPledgerConfirmationEmail,
} from '../../../lib/pledge/emails';

export const dynamic = 'force-dynamic';

function getIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp;
  return 'unknown';
}

function hashIp(ip: string): string {
  return createHash('sha256').update(ip + ':nbcfc-pledge').digest('hex').slice(0, 24);
}

function toInt(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v)) return Math.trunc(v);
  if (typeof v === 'string') {
    const s = v.trim();
    if (!/^\d+$/.test(s)) return null;
    const n = Number(s);
    if (!Number.isFinite(n)) return null;
    return n;
  }
  return null;
}

function getString(v: unknown): string {
  if (typeof v !== 'string') return '';
  return v.trim().replace(/\s+/g, ' ');
}

function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 254;
}

type Body = {
  firstName?: unknown;
  surname?: unknown;
  email?: unknown;
  consent?: unknown;
  monthlyCents?: unknown;
  /** 3, 6 or 12. The only field that decides the total. */
  months?: unknown;
  /** Accepted but ignored: the server derives the total from monthly × months. */
  totalCents?: unknown;
  project?: unknown;
  website?: unknown;       // honeypot
};

// Reject a submission whose Origin belongs to another site. A same-origin
// `fetch` either sends a matching Origin or omits it altogether, so a missing
// header is allowed rather than refused — this must never block a real pledge.
function fromAnotherSite(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  try {
    const claimed = new URL(origin).host;
    const host = req.headers.get('host');
    return host ? claimed !== host : false;
  } catch {
    return true;
  }
}

// A double-tap, a retry after a timeout, or an impatient second press would
// otherwise write two rows and inflate a public figure. Same person, same
// amounts, inside this window, is treated as one pledge.
const DUPLICATE_WINDOW_MS = 120_000;

export async function POST(req: Request) {
  try {
    const ip = getIp(req);
    if (!rateLimit.perIP(ip)) {
      return NextResponse.json({ success: false, error: 'Too many submissions. Please try again later.' }, { status: 429 });
    }

    const body = (await req.json().catch(() => null)) as Body | null;
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
    }

    // Honeypot: pretend success and move on.
    if (getString(body.website)) {
      return NextResponse.json({ success: true, ignored: true });
    }

    if (fromAnotherSite(req)) {
      return NextResponse.json({ success: false, error: 'Invalid request origin.' }, { status: 403 });
    }

    const firstName = getString(body.firstName);
    const surname = getString(body.surname);
    const email = getString(body.email);

    if (firstName.length < 2 || firstName.length > 80) {
      return NextResponse.json({ success: false, field: 'firstName', error: 'Please enter your first name.' }, { status: 400 });
    }
    if (surname.length < 2 || surname.length > 80) {
      return NextResponse.json({ success: false, field: 'surname', error: 'Please enter your surname.' }, { status: 400 });
    }
    if (!isEmail(email)) {
      return NextResponse.json({ success: false, field: 'email', error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (body.consent !== true) {
      return NextResponse.json({ success: false, field: 'consent', error: 'Please confirm consent before pledging.' }, { status: 400 });
    }
    const monthlyCents = toInt(body.monthlyCents);
    if (monthlyCents === null || monthlyCents <= 0) {
      return NextResponse.json({ success: false, field: 'monthlyCents', error: 'Please enter a monthly pledge amount in Rand.' }, { status: 400 });
    }
    // R100 000 a month is not a pledge this form should be able to record; a
    // typo with one zero too many would otherwise inflate the public figure.
    if (monthlyCents > 10_000_000) {
      return NextResponse.json({ success: false, field: 'monthlyCents', error: 'That monthly amount is too large. Please check the figure.' }, { status: 400 });
    }

    const months = toInt(body.months);
    if (!isPledgeTerm(months)) {
      return NextResponse.json({ success: false, field: 'months', error: 'Please choose 3, 6 or 12 months.' }, { status: 400 });
    }

    // Derived, never read from the request. `body.totalCents` is ignored on
    // purpose: a total that disagrees with the term it was chosen over is a
    // pledge the office cannot reconcile, and the browser is not the authority
    // on money. Recomputing here also means an old cached form still works.
    const totalCents = pledgeTotalCents(monthlyCents, months);

    // A project is optional — the pledge form inside the New Building section
    // does not name one — but if one is sent it must be a real campaign project
    // from the allowlist. Never trust the label the browser chose to send.
    const rawProject = getString(body.project);
    let project: ProjectId | null = null;
    if (rawProject) {
      if (!isProjectId(rawProject)) {
        return NextResponse.json(
          { success: false, field: 'project', error: 'Please choose the project this pledge supports.' },
          { status: 400 }
        );
      }
      project = rawProject;
    }

    if (!rateLimit.perEmail(email)) {
      return NextResponse.json({ success: false, error: 'Too many submissions from this email. Please try again later.' }, { status: 429 });
    }

    const normalizedEmail = email.toLowerCase();
    const userAgent = (req.headers.get('user-agent') || '').slice(0, 500);

    // Same person, same amounts, same project, moments apart: one pledge, not
    // two. The project is part of the identity of the pledge — the same amount
    // given to two different projects is two commitments, not a double-tap.
    // When no project is named the clause is omitted entirely rather than set
    // to null, so this query still runs against a database that has not yet
    // had the pledge-project migration applied.
    const recentDuplicate = await prisma.pledge.findFirst({
      where: {
        normalizedEmail,
        monthlyCents,
        totalCents,
        months,
        ...(project ? { project } : {}),
        deletedAt: null,
        createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
      },
      select: { id: true },
      orderBy: { createdAt: 'desc' },
    });
    if (recentDuplicate) {
      return NextResponse.json({
        success: true,
        duplicate: true,
        id: recentDuplicate.id,
        totals: await getPublicTotals(),
      });
    }

    let pledgeId: string;
    try {
      const created = await prisma.pledge.create({
        data: {
          firstName,
          surname,
          email,
          normalizedEmail,
          monthlyCents,
          totalCents,
          months,
          // Written only when a project was actually named. A null is left out
          // of the insert rather than written, so a pledge from the older form
          // cannot fail on a database that has not had the migration applied.
          ...(project ? { project } : {}),
          consentAt: new Date(),
          ipHash: hashIp(ip),
          userAgent,
        },
        select: { id: true },
      });
      pledgeId = created.id;
    } catch (dbError) {
      console.error('[pledge] DB error:', dbError);
      return NextResponse.json(
        { success: false, error: 'We could not save your pledge right now. Please try again shortly.' },
        { status: 503 }
      );
    }

    // Emails — fire and forget; do not block the response. Both run with the
    // same timeout/safety as the existing pledge-equivalent /api/contact-email.
    // The office needs the project: a pledge it cannot allocate to a project is
    // a phone call, not a figure.
    const projectName = projectById(project)?.name ?? null;
    const promisedConfirmation = sendPledgerConfirmationEmail({
      firstName, surname, email, monthlyCents, totalCents, months, projectName,
    });
    const promisedOffice = sendOfficeNotificationEmail({
      firstName, surname, email, monthlyCents, totalCents, months, projectName,
    });
    void Promise.allSettled([promisedConfirmation, promisedOffice]).then((results) => {
      for (const r of results) {
        if (r.status === 'rejected') console.warn('[pledge] email side-effect failed:', r.reason);
        else if (!r.value?.ok) console.warn('[pledge] email side-effect failed:', r.value?.error);
      }
    });

    const totals = await getPublicTotals();
    return NextResponse.json(
      { success: true, id: pledgeId, totals },
      { status: 201 }
    );
  } catch (err) {
    console.error('[pledge] unexpected error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected server error.' }, { status: 500 });
  }
}
