// Magic-link issuance and verification.
//
// The link itself is a signSessionToken({email, jti, exp}) carried in the
// callback URL. Single-use enforcement lives here via an in-memory JtiCache:
// once a `jti` has been redeemed, subsequent calls fail. The cache is process-
// local — adequate for a single Vercel instance plus the dev server. A multi-
// instance deployment would swap this for a Postgres-backed table; the
// call-site here does not change.

import { signSessionToken, verifySessionToken } from './session';

const TTL_MS = 1000 * 60 * 15; // 15 minutes

// Cap the cache to prevent unbounded growth across the lifetime of a process.
const MAX_JTIS = 1024;
const redeemed = new Map<string, number>(); // jti -> redeemed-at ms

function gcJtiCache(now: number) {
  if (redeemed.size < MAX_JTIS) return;
  // drop entries older than 1 hour, fine-grained enough for the 15-min TTL.
  for (const [jti, t] of redeemed.entries()) {
    if (now - t > 1000 * 60 * 60) redeemed.delete(jti);
  }
}

export function issueMagicLinkToken(email: string): { token: string; expiresAt: number } {
  const jti = crypto.getRandomValues(new Uint8Array(16));
  const jtiHex = Array.from(jti, (b) => b.toString(16).padStart(2, '0')).join('');
  const token = signSessionToken({ email, jti: jtiHex, ttlMs: TTL_MS });
  return { token, expiresAt: Date.now() + TTL_MS };
}

export type Redemption =
  | { ok: true; email: string }
  | { ok: false; reason: 'invalid' | 'reused' | 'expired' | 'unauthorised' };

export function redeemMagicLinkToken(rawToken: string, allowedEmails: ReadonlySet<string>): Redemption {
  const session = verifySessionToken(rawToken);
  if (!session) {
    // distinguish ?  cheap: not for unauthenticated callers. We never want to
    // tell an attacker whether a token expired or was forged. Always return
    // 'invalid' for both.
    return { ok: false, reason: 'invalid' };
  }
  // verifySessionToken already checks exp; we still need email validity here.
  const tokenData = parseTokenTail(rawToken);
  if (!tokenData?.jti) return { ok: false, reason: 'invalid' };
  if (!allowedEmails.has(session.email.toLowerCase())) {
    return { ok: false, reason: 'unauthorised' };
  }
  const now = Date.now();
  gcJtiCache(now);
  if (redeemed.has(tokenData.jti)) {
    return { ok: false, reason: 'reused' };
  }
  redeemed.set(tokenData.jti, now);
  return { ok: true, email: session.email.toLowerCase() };
}

function parseTokenTail(token: string): { jti?: string } | null {
  const dot = token.indexOf('.');
  if (dot < 1) return null;
  try {
    const head = token.slice(0, dot);
    let bin = '';
    const padded = head.replace(/-/g, '+').replace(/_/g, '/') +
      '='.repeat((4 - (head.length % 4)) % 4);
    bin = atob(padded);
    const json = decodeURIComponent(escape(bin));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function adminEmailAllowList(): ReadonlySet<string> {
  const raw = process.env.ADMIN_EMAILS?.trim() ?? '';
  return new Set(
    raw.split(',').map((s) => s.trim().toLowerCase()).filter((s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))
  );
}
