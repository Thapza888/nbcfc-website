import { createHmac, timingSafeEqual } from 'crypto';

export const NEW_BELIEVERS_ACCESS_COOKIE = 'nbcfc_nb_access';

export function getExpectedAccessToken(): string {
  const secret =
    process.env.NEW_BELIEVERS_AUTH_SECRET ||
    process.env.CRON_SECRET ||
    'nbcfc-new-believers-dev-secret';
  return createHmac('sha256', secret).update('new-believers-granted').digest('hex');
}

export function verifyNewBelieversPassword(input: string): boolean {
  const expected = process.env.NEW_BELIEVERS_PAGE_PASSWORD || 'NBCFC1704';
  if (!input || typeof input !== 'string') return false;

  try {
    const a = Buffer.from(input, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

type CookieReader = {
  get: (name: string) => { value: string } | undefined;
};

export function hasNewBelieversAccess(cookies: CookieReader): boolean {
  const value = cookies.get(NEW_BELIEVERS_ACCESS_COOKIE)?.value;
  return value === getExpectedAccessToken();
}

export function getNewBelieversAccessCookie() {
  return {
    name: NEW_BELIEVERS_ACCESS_COOKIE,
    value: getExpectedAccessToken(),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 90,
  };
}
