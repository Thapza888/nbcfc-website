// Server-side session for the admin pledge surface.
//
// Single dependency: web crypto. No iron-session, no jose. The cookie holds a
// base64url-encoded JSON payload and a base64url HMAC-SHA-256 of that payload,
// sign-verify pattern with a server-only SESSION_SECRET. Tampering with either
// half fails the length-prefixed comparison ("safeCompare"). Expiry is enforced
// inside the payload itself.
//
// Same shape is used for single-use magic-link tokens — the difference is only
// that magic links also carry a `jti` and are one-shot via the JtiCache in
// `magicLink.ts`.

import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'nbcfc_admin';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export type AdminSession = {
  email: string;
  iat: number;
  exp: number;
};

function getSecret(): string | null {
  const raw = process.env.SESSION_SECRET?.trim();
  if (!raw || raw.length < 16) return null;
  return raw;
}

function b64urlEncode(bytes: ArrayBuffer | Uint8Array | string): string {
  const buf = typeof bytes === 'string'
    ? new TextEncoder().encode(bytes)
    : bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < buf.length; i++) bin += String.fromCharCode(buf[i]);
  // Buffer exists in Node, but the runtime also has btoa. We use btoa to stay
  // out of Node-only APIs where they're not declared.
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlDecode(s: string): Uint8Array {
  const pad = s.length % 4 === 0 ? '' : '='.repeat(4 - (s.length % 4));
  const norm = s.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(norm);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function safeStringCompare(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  // Both inputs are base64url HMAC outputs; fix the comparator to length.
  const ab = new TextEncoder().encode(a);
  const bb = new TextEncoder().encode(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function signSessionToken(payload: Omit<AdminSession, 'iat' | 'exp'> & { ttlMs?: number; jti?: string }): string {
  const secret = getSecret();
  if (!secret) throw new Error('SESSION_SECRET is not configured');
  const now = Date.now();
  const ttl = payload.ttlMs ?? SESSION_TTL_MS;
  const body: Record<string, unknown> = {
    email: payload.email,
    iat: now,
    exp: now + ttl,
  };
  if (payload.jti) body.jti = payload.jti;
  const json = JSON.stringify(body);
  const head = b64urlEncode(json);
  const sig = createHmac('sha256', secret).update(head).digest();
  const tail = b64urlEncode(sig);
  return `${head}.${tail}`;
}

export function verifySessionToken(token: string | undefined | null): AdminSession | null {
  if (!token) return null;
  const secret = getSecret();
  if (!secret) return null;
  const dot = token.indexOf('.');
  if (dot < 1) return null;
  const head = token.slice(0, dot);
  const tail = token.slice(dot + 1);
  const expected = createHmac('sha256', secret).update(head).digest();
  const expectedStr = b64urlEncode(expected);
  if (!safeStringCompare(tail, expectedStr)) return null;
  try {
    const json = new TextDecoder().decode(b64urlDecode(head));
    const data = JSON.parse(json) as AdminSession;
    if (!data || typeof data.email !== 'string' || typeof data.exp !== 'number') return null;
    if (Date.now() >= data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

export async function readAdminSession(): Promise<AdminSession | null> {
  try {
    const store = await cookies();
    const c = store.get(COOKIE_NAME);
    return verifySessionToken(c?.value);
  } catch {
    return null;
  }
}

export function cookieOptions(maxAgeMs: number = SESSION_TTL_MS) {
  return {
    name: COOKIE_NAME,
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
      path: '/',
      maxAge: Math.floor(maxAgeMs / 1000),
    },
  };
}
