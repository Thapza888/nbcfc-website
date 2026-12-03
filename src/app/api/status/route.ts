// GET /api/status — run (or return a recently cached) website health check.
//
// Who may call it:
//   • an authenticated admin (the cookie every /api/admin/* route trusts), or
//   • the holder of the read-only share token, passed as ?key= or the
//     x-status-token header.
//
// Nobody else. There is no path in this file that reads a URL from the
// request, so the endpoint cannot be pointed at an arbitrary target.
//
// `?fresh=1` is honoured only for admins, so a shared link can never force a
// new sweep of the whole site.

import { NextResponse } from 'next/server';
import { readAdminSession } from '../../../lib/pledge/session';
import { rateLimit } from '../../../lib/pledge/rateLimit';
import { runChecks } from '../../../lib/status/check';
import { viewTokenMatches } from '../../../lib/status/token';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 60;

function getIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const session = await readAdminSession();
    const isAdmin = Boolean(session);
    const token = url.searchParams.get('key') || req.headers.get('x-status-token');
    const isViewer = !isAdmin && viewTokenMatches(token);

    if (!isAdmin && !isViewer) {
      return NextResponse.json({ error: 'unauthenticated' }, { status: 401 });
    }

    if (!rateLimit.perStatusIP(getIp(req))) {
      return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 });
    }

    const fresh = isAdmin && url.searchParams.get('fresh') === '1';
    const payload = await runChecks({ maxAgeMs: fresh ? 0 : undefined });

    return NextResponse.json(payload, {
      headers: { 'cache-control': 'no-store' },
    });
  } catch (err) {
    console.error('[status] check failed:', err);
    return NextResponse.json({ error: 'The health check could not run.' }, { status: 500 });
  }
}
