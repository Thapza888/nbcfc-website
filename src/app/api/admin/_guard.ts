// Internal helper — every /api/admin/* route imports this to enforce server-
// side auth. No request body, no client cookie, no header, can produce an
// authenticated admin action without going through here.

import { NextResponse } from 'next/server';
import { readAdminSession } from '../../../lib/pledge/session';

export async function requireAdmin() {
  const session = await readAdminSession();
  if (!session) return { ok: false as const, response: NextResponse.json({ error: 'unauthenticated' }, { status: 401 }) };
  return { ok: true as const, email: session.email };
}
