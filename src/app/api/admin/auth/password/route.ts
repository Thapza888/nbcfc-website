// POST /api/admin/auth/password — email + password sign in.
//
// Replaces the magic-link flow entirely. There is no emailed URL, no one-shot
// token, and no cross-site navigation to survive, which is precisely why it
// works where the link did not.
//
// Codes:
//   • 400 — malformed body / missing field
//   • 401 — wrong email or wrong password (one message, never which)
//   • 403 — the request came from another site
//   • 429 — too many attempts; the address is temporarily locked
//   • 503 — no credentials configured on this server
//
// The failure message is identical for an unknown address and a bad password,
// and an unknown address still pays a full scrypt computation, so neither the
// body nor the timing tells an attacker whether an account exists.
//
// On success the same signed, HttpOnly, SameSite=Strict session cookie is
// minted that every /api/admin/* route already verifies through _guard.ts.

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  isAdminAuthConfigured,
  lockRemainingMs,
  verifyAdminPassword,
} from '../../../../../lib/pledge/adminAuth';
import { rateLimit } from '../../../../../lib/pledge/rateLimit';
import { cookieOptions, signSessionToken } from '../../../../../lib/pledge/session';

export const dynamic = 'force-dynamic';

const GENERIC_FAILURE = 'Email or password is incorrect.';

function getIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp;
  return 'unknown';
}

// A same-origin fetch either sends a matching Origin or omits it. A missing
// header is allowed rather than refused, so a real sign-in is never blocked.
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

function getString(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export async function POST(req: Request) {
  try {
    if (!isAdminAuthConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Admin sign-in is not configured on this server.' },
        { status: 503 }
      );
    }

    if (fromAnotherSite(req)) {
      return NextResponse.json({ success: false, error: 'Invalid request origin.' }, { status: 403 });
    }

    if (!rateLimit.perLoginIP(getIp(req))) {
      return NextResponse.json(
        { success: false, error: 'Too many sign-in attempts. Please try again later.' },
        { status: 429 }
      );
    }

    const body = (await req.json().catch(() => null)) as
      | { email?: unknown; password?: unknown }
      | null;
    if (!body) {
      return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
    }

    const email = getString(body.email, 320);
    // Passwords are NOT trimmed — a leading or trailing space is a legitimate
    // character and silently stripping it would lock people out.
    const password = typeof body.password === 'string' ? body.password.slice(0, 1024) : '';

    if (!email || !password) {
      return NextResponse.json({ success: false, error: GENERIC_FAILURE }, { status: 401 });
    }

    // Report a lock before doing any work, so a locked attacker learns nothing
    // and a locked legitimate user gets told why.
    if (lockRemainingMs(email) > 0) {
      return NextResponse.json(
        { success: false, error: 'Too many failed attempts. This account is locked for 15 minutes.' },
        { status: 429 }
      );
    }

    const result = verifyAdminPassword(email, password);

    if (!result.ok) {
      if (result.reason === 'unconfigured') {
        return NextResponse.json(
          { success: false, error: 'Admin sign-in is not configured on this server.' },
          { status: 503 }
        );
      }
      if (result.reason === 'locked') {
        return NextResponse.json(
          { success: false, error: 'Too many failed attempts. This account is locked for 15 minutes.' },
          { status: 429 }
        );
      }
      return NextResponse.json({ success: false, error: GENERIC_FAILURE }, { status: 401 });
    }

    const token = signSessionToken({ email: result.email });
    const opts = cookieOptions();
    const store = await cookies();
    store.set(opts.name, token, opts.options);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[admin-auth] unexpected error:', err);
    return NextResponse.json({ success: false, error: 'Unexpected server error.' }, { status: 500 });
  }
}
