import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  getNewBelieversAccessCookie,
  hasNewBelieversAccess,
  verifyNewBelieversPassword,
} from '../../../lib/newBelieversAuth';

export async function GET() {
  const cookieStore = await cookies();
  return NextResponse.json({ ok: hasNewBelieversAccess(cookieStore) });
}

export async function POST(request: Request) {
  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  const password = typeof body.password === 'string' ? body.password : '';
  if (!verifyNewBelieversPassword(password)) {
    return NextResponse.json({ ok: false, error: 'Incorrect password' }, { status: 401 });
  }

  const cookieStore = await cookies();
  const opts = getNewBelieversAccessCookie();
  cookieStore.set(opts);

  return NextResponse.json({ ok: true });
}
