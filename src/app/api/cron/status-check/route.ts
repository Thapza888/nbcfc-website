// GET /api/cron/status-check — the daily sweep.
//
// Runs the full check and, only when something is broken, sends one email to
// the owner (thapelo@nbcfc.org.za). Silence means healthy: no all-clear mail on
// a good day, so the inbox stays meaningful.
//
// Authorised like the other cron in this project: Vercel sends
// `Authorization: Bearer $CRON_SECRET` automatically when CRON_SECRET is set.
// An `x-cron-secret` header is also accepted for manual runs. A secret in the
// query string is deliberately refused — it would land in access logs.
// With no CRON_SECRET configured the route refuses to run at all.

import { NextResponse } from 'next/server';
import { runChecks, type CheckResult } from '../../../../lib/status/check';
import { viewToken, isViewConfigured, constantTimeEqual } from '../../../../lib/status/token';
import { sendEmail } from '../../../../lib/sendEmail';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 60;

function isAuthorized(req: Request): boolean {
  const secret = (process.env.CRON_SECRET || '').trim();
  // Refuse rather than run on an unset or trivially short secret.
  if (secret.length < 16) return false;

  // Vercel's scheduler sends `Authorization: Bearer $CRON_SECRET`. A secret in
  // the query string is deliberately NOT accepted: query strings land in
  // access logs and browser history. Compare in constant time.
  const auth = req.headers.get('authorization') || '';
  const bearer = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const custom = req.headers.get('x-cron-secret') || '';
  return (
    (bearer.length > 0 && constantTimeEqual(bearer, secret)) ||
    (custom.length > 0 && constantTimeEqual(custom, secret))
  );
}

// Every website-health notification goes to one inbox. The owner asked for all
// of them at thapelo@nbcfc.org.za, so that is the default; STATUS_ALERT_EMAIL
// can change it later without a code edit, but the owner's address is what
// ships.
const DEFAULT_ALERT_EMAIL = 'thapelo@nbcfc.org.za';

function alertRecipient(): string {
  return (process.env.STATUS_ALERT_EMAIL || '').trim() || DEFAULT_ALERT_EMAIL;
}

function row(r: CheckResult): string {
  const code = r.status === null ? 'no response' : String(r.status);
  return `  • ${r.label} — ${code}${r.note ? ` (${r.note})` : ''}\n    ${r.url}`;
}

function buildEmail(broken: CheckResult[], origin: string, generatedAt: string) {
  const count = broken.length;
  const subject = `NBCFC website: ${count} link${count === 1 ? '' : 's'} need attention`;

  const shareLine = isViewConfigured()
    ? `Live report: ${origin}/status?key=${viewToken()}`
    : `Sign in at ${origin}/admin/status for the live report.`;

  const list = broken.map(row).join('\n');

  const text = [
    `${count} link${count === 1 ? '' : 's'} on the NBCFC website did not return OK.`,
    '',
    'What is broken:',
    list,
    '',
    shareLine,
    '',
    `Checked ${new Date(generatedAt).toLocaleString('en-ZA', { timeZone: 'Africa/Johannesburg' })}.`,
    'This is an automated message from the website health console.',
  ].join('\n');

  const html = `
    <h2>NBCFC website health</h2>
    <p><strong>${count}</strong> link${count === 1 ? '' : 's'} did not return OK.</p>
    <ul>
      ${broken
        .map(
          (r) =>
            `<li><strong>${escapeHtml(r.label)}</strong> — ${r.status === null ? 'no response' : r.status}` +
            `${r.note ? ` <em>(${escapeHtml(r.note)})</em>` : ''}<br/>` +
            `<a href="${escapeHtml(r.url)}">${escapeHtml(r.url)}</a></li>`
        )
        .join('\n')}
    </ul>
    <p>${shareLine.startsWith('Live report')
      ? `<a href="${escapeHtml(`${origin}/status?key=${viewToken()}`)}">Open the live report</a>`
      : `Sign in at <a href="${escapeHtml(`${origin}/admin/status`)}">${escapeHtml(`${origin}/admin/status`)}</a>`}</p>
    <p style="color:#666;font-size:12px">Checked ${escapeHtml(
      new Date(generatedAt).toLocaleString('en-ZA', { timeZone: 'Africa/Johannesburg' })
    )}. Automated message from the website health console.</p>
  `;

  return { subject, text, html };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const payload = await runChecks({ maxAgeMs: 0 });
    const broken = payload.results.filter((r) => !r.ok);

    let emailed = false;
    if (broken.length > 0) {
      const to = alertRecipient();
      try {
        await sendEmail({ to, ...buildEmail(broken, payload.origin, payload.generatedAt) });
        emailed = true;
      } catch (error) {
        console.error('[status-cron] alert email failed:', error);
      }
    }

    return NextResponse.json({
      success: true,
      generatedAt: payload.generatedAt,
      origin: payload.origin,
      checked: payload.summary.total,
      broken: broken.length,
      emailed,
    });
  } catch (error) {
    console.error('[status-cron] unexpected error:', error);
    return NextResponse.json({ success: false, error: 'Unexpected server error.' }, { status: 500 });
  }
}
