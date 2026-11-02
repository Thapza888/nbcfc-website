// POST /api/admin/auth/signout — clears the admin session cookie.

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function POST() {
  const store = await cookies();
  store.delete('nbcfc_admin');
  return NextResponse.json({ success: true });
}
