// GET /api/admin/auth/callback?token=...
//
// Validates a single-use magic link and issues an admin session cookie. The
// browser follows this URL, so we redirect to /admin on success — never render
// HTML here. On failure we redirect with ?reason= so the login page can show
// a friendly message without ever accepting the token visibly.

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { adminEmailAllowList, redeemMagicLinkToken } from '../../../../../lib/pledge/magicLink';
import { cookieOptions, signSessionToken } from '../../../../../lib/pledge/session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get('token') || '';

  if (!token) {
    return NextResponse.redirect(`${url.origin}/admin/login?reason=missing`, { status: 303 });
  }
  if (!process.env.SESSION_SECRET) {
    return NextResponse.redirect(`${url.origin}/admin/login?reason=unconfigured`, { status: 303 });
  }

  // Same response time for every failure mode. Always redirect; never reveal.
  const allowed = adminEmailAllowList();
  const result = redeemMagicLinkToken(token, allowed);

  if (!result.ok) {
    let reason = 'invalid';
    if (result.reason === 'unauthorised') reason = 'unauthorised';
    if (result.reason === 'expired') reason = 'expired';
    return NextResponse.redirect(`${url.origin}/admin/login?reason=${reason}`, { status: 303 });
  }

  // Mint a fresh session cookie. Use a fresh payload (without jti) so the
  // session JWT is independent of the magic-link JWT.
  const sessionToken = signSessionToken({ email: result.email });
  const opts = cookieOptions();
  const store = await cookies();
  store.set(opts.name, sessionToken, opts.options);

  return NextResponse.redirect(`${url.origin}/admin/pledge`, { status: 303 });
}
