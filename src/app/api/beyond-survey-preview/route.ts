import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { isBeyondSurveyAdminAccess } from '../../../lib/beyondSurveySchedule';

const COOKIE_NAME = 'beyond-survey-preview';
const COOKIE_VALUE = '1';
const COOKIE_MAX_AGE = 60 * 60; // 1 hour

function createCookieResponse(body: Record<string, unknown>, status = 200) {
  const response = NextResponse.json(body, { status });
  const secureAttr = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  response.headers.set(
    'Set-Cookie',
    `${COOKIE_NAME}=${COOKIE_VALUE}; Path=/; Max-Age=${COOKIE_MAX_AGE}; HttpOnly; SameSite=Lax${secureAttr}`
  );
  return response;
}

// `cookies()` is async from Next 15 on; awaiting it is required, not optional.
async function hasValidPreviewCookie() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(COOKIE_NAME);
  return cookie?.value === COOKIE_VALUE;
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!payload || typeof payload.password !== 'string') {
      return NextResponse.json({ success: false, error: 'Password is required.' }, { status: 400 });
    }

    if (!isBeyondSurveyAdminAccess(payload.password)) {
      return NextResponse.json({ success: false, error: 'Incorrect password.' }, { status: 401 });
    }

    return createCookieResponse({ success: true });
  } catch (error) {
    console.error('Preview auth error:', error);
    return NextResponse.json({ success: false, error: 'Unable to validate preview access.' }, { status: 500 });
  }
}

export async function GET() {
  if (!(await hasValidPreviewCookie())) {
    return NextResponse.json({ success: false, error: 'Not authorized.' }, { status: 401 });
  }

  return NextResponse.json({ success: true });
}
