// reCAPTCHA v3 server-side verification.
//
// Verifies the token Google returns from the client widget against
// RECAPTCHA_SECRET. A score below `MIN_SCORE` is rejected. If
// RECAPTCHA_SECRET is unset, verification is skipped and the endpoint
// returns a 503 with a clear message — better than silently accepting bots.
//
// This notice propagates to the client form: with no secret, the form
// submits nothing and a banner shows the configuration requirement.

const MIN_SCORE = 0.5;

export type RecaptchaResult =
  | { ok: true; score: number }
  | { ok: false; reason: 'missing' | 'invalid' | 'low-score' | 'unconfigured' };

export async function verifyRecaptcha(token: string | undefined | null): Promise<RecaptchaResult> {
  const secret = process.env.RECAPTCHA_SECRET?.trim();
  if (!secret) return { ok: false, reason: 'unconfigured' };
  if (!token) return { ok: false, reason: 'missing' };
  try {
    const body = new URLSearchParams({ secret, response: token });
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    const data = await res.json().catch(() => null) as {
      success?: boolean;
      score?: number;
      'error-codes'?: string[];
    } | null;
    if (!data?.success) return { ok: false, reason: 'invalid' };
    if (typeof data.score !== 'number') return { ok: false, reason: 'invalid' };
    if (data.score < MIN_SCORE) return { ok: false, reason: 'low-score' };
    return { ok: true, score: data.score };
  } catch {
    return { ok: false, reason: 'invalid' };
  }
}

export function isRecaptchaConfigured(): boolean {
  return !!process.env.RECAPTCHA_SECRET?.trim() && !!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
}
