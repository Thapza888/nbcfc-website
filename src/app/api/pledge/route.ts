// POST /api/pledge
//
// Receives a pledge submission. Persists the row, recomputes totals, fires
// confirmation + office notification emails, returns the latest totals so the
// client can animate the barometers without a follow-up GET.
//
// Hard bans / soft fails:
//   • 400 — schema invalid (incl. honeypot tripped, where we still 200-success
//     to a bot to avoid feedback)
//   • 429 — per-IP or per-email rate limit
//   • 503 — RECAPTCHA_SECRET unset, or database unavailable
//
// honeypot convention: a hidden field the bot fills. We return 200 with
// `{ignored:true}` so the bot doesn't learn anything — and the database
// does not get a fake row.

import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { prisma } from '../../../lib/prisma';
import { verifyRecaptcha, isRecaptchaConfigured } from '../../../lib/pledge/reCAPTCHA';
import { rateLimit } from '../../../lib/pledge/rateLimit';
import { getPublicTotals } from '../../../lib/pledge/totals';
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
  totalCents?: unknown;
  website?: unknown;       // honeypot
  recaptchaToken?: unknown;
  submissionId?: unknown;  // optional idempotency id from the form
};

export async function POST(req: Request) {
  try {
    if (!isRecaptchaConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Pledges are temporarily unavailable. Please try again shortly.' },
        { status: 503 }
      );
    }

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
    const totalCents = toInt(body.totalCents);
    if (monthlyCents === null || monthlyCents <= 0) {
      return NextResponse.json({ success: false, field: 'monthlyCents', error: 'Please enter a monthly pledge amount in Rand.' }, { status: 400 });
    }
    if (totalCents === null || totalCents <= 0) {
      return NextResponse.json({ success: false, field: 'totalCents', error: 'Please enter a total pledge amount in Rand.' }, { status: 400 });
    }

    if (!rateLimit.perEmail(email)) {
      return NextResponse.json({ success: false, error: 'Too many submissions from this email. Please try again later.' }, { status: 429 });
    }

    const captcha = await verifyRecaptcha(getString(body.recaptchaToken) || undefined);
    if (!captcha.ok) {
      const message =
        captcha.reason === 'low-score' ? 'Submission rejected as automated. Please try again.' :
        captcha.reason === 'unconfigured' ? 'Pledges are temporarily unavailable.' :
        'Verification failed. Please try again.';
      const code = captcha.reason === 'unconfigured' ? 503 : 400;
      return NextResponse.json({ success: false, error: message }, { status: code });
    }

    const normalizedEmail = email.toLowerCase();
    const userAgent = (req.headers.get('user-agent') || '').slice(0, 500);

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
          consentAt: new Date(),
          ipHash: hashIp(ip),
          userAgent,
          recaptchaScore: captcha.score,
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
    const promisedConfirmation = sendPledgerConfirmationEmail({
      firstName, surname, email, monthlyCents, totalCents,
    });
    const promisedOffice = sendOfficeNotificationEmail({
      firstName, surname, email, monthlyCents, totalCents,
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
