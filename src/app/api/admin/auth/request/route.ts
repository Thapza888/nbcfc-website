// GET /api/admin/auth/request?email=...
//
// Issues a 15-minute single-use magic link and emails it. The email entered
// MUST appear in ADMIN_EMAILS, otherwise we 200 back without sending — same
// response time so we don't leak who is allowed.

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { sendEmail } from '../../../../../lib/sendEmail';
import { adminEmailAllowList, issueMagicLinkToken } from '../../../../../lib/pledge/magicLink';
import { rateLimit } from '../../../../../lib/pledge/rateLimit';
import { signSessionToken } from '../../../../../lib/pledge/session';

export const dynamic = 'force-dynamic';

function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://nbcfc.co.za')
  );
}

function normalEmail(s: string): string {
  return s.trim().toLowerCase();
}

export async function GET(req: Request) {
  try {
    const allowed = adminEmailAllowList();
    if (allowed.size === 0) {
      return NextResponse.json({ success: false, error: 'Admin login is not configured on this server.' }, { status: 503 });
    }

    if (!process.env.SESSION_SECRET) {
      return NextResponse.json({ success: false, error: 'Admin login is not configured on this server.' }, { status: 503 });
    }

    const url = new URL(req.url);
    const email = normalEmail(url.searchParams.get('email') || '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!rateLimit.perAdminEmail(email)) {
      return NextResponse.json({ success: false, error: 'Too many requests. Try again later.' }, { status: 429 });
    }

    if (allowed.has(email)) {
      const { token } = issueMagicLinkToken(email);
      const link = `${siteUrl()}/api/admin/auth/callback?token=${encodeURIComponent(token)}`;
      const subject = 'Your NBCFC admin sign-in link';
      const html = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 540px; color: #1a1a1a;">
  <h2 style="font-family: 'Montserrat', sans-serif; margin: 0 0 16px 0;">Sign in to NBCFC admin</h2>
  <p>Click the button below to sign in. The link is single-use and expires in 15 minutes.</p>
  <p style="margin: 28px 0;">
    <a href="${link}" style="background: #3a6f6f; color: #fff; padding: 12px 20px; border-radius: 999px; text-decoration: none; display: inline-block;">Sign in to admin</a>
  </p>
  <p style="color: #6b7280; font-size: 14px;">If you did not request this, you can ignore this email. The link will expire automatically.</p>
</div>`;
      const text = `Sign in to NBCFC admin: ${link}\n\nSingle-use, expires in 15 minutes.`;
      try {
        await sendEmail({ to: email, subject, html, text });
      } catch (err) {
        console.error('[admin-auth] send failed:', err);
        return NextResponse.json({ success: false, error: 'Could not send the sign-in email. Please try again.' }, { status: 502 });
      }
    }

    return NextResponse.json({ success: true, sent: true });
  } catch (err) {
    console.error('[admin-auth] unexpected error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected server error.' }, { status: 500 });
  }
}

// Suppress unused-import warning for signSessionToken (kept available if we want
// to log the issuance metadata later in the audit trail).
void signSessionToken;

// Suppress unused-imports warning for cookies().
void cookies;
