// Admin credential verification — email + password, no emailed links.
//
// Why this exists: magic links were removed. The emailed single-use URL failed
// in production for structural reasons that no amount of patching fixes —
// mail scanners prefetch the URL and burn the one-shot token before a human
// ever clicks it, and the SameSite=Strict session cookie does not survive the
// cross-site navigation plus apex→www hop that a link click involves. A form
// post has neither problem.
//
// Storage
// -------
// Credentials live in ONE environment variable, `ADMIN_PASSWORD_HASHES`. Its
// keys are the admin list, so there is exactly one source of truth for both
// "who is an admin" and "what is their password". `ADMIN_EMAILS` is no longer
// read by anything.
//
//   ADMIN_PASSWORD_HASHES="admin@x.org:scrypt|16384|8|1|SALT|HASH;thapelo@x.org:scrypt|..."
//
// Per-entry format:  <email>:scrypt|<N>|<r>|<p>|<salt base64url>|<hash base64url>
// Entries are separated by ';'. '|' rather than '$' is deliberate: '$' is
// expanded by shells, and a credential store that breaks when someone quotes
// it wrong is a credential store that will one day be pasted in plaintext.
//
// Hashing is Node's built-in scrypt with a per-credential random salt. No
// dependency was added. scrypt is memory-hard, so an attacker holding this env
// var cannot cheaply brute-force it offline.
//
// Lockout
// -------
// A password is guessable in a way a magic link is not, so verification is
// rate-limited and locked, not merely slowed. Five failures against one address
// locks that address for 15 minutes. Failures are counted per address, not per
// IP, so rotating IPs buys an attacker nothing.
//
// Enumeration
// -----------
// An unknown address still pays for a full scrypt computation against a dummy
// salt, and every failure returns the same message. Neither the response body
// nor the response time reveals whether an address exists.

import { scryptSync, timingSafeEqual, randomBytes } from 'node:crypto';

const KEYLEN = 64;
const PARAMS_DEFAULT = { N: 16384, r: 8, p: 1 };

// 128 * N * r is the working-memory requirement; give scrypt room above it.
const MAXMEM = 64 * 1024 * 1024;

export type Credential = {
  email: string;
  N: number;
  r: number;
  p: number;
  salt: Buffer;
  hash: Buffer;
};

// ── parsing ─────────────────────────────────────────────────────────────────

function b64urlToBuf(s: string): Buffer {
  const norm = s.replace(/-/g, '+').replace(/_/g, '/');
  const pad = norm.length % 4 === 0 ? '' : '='.repeat(4 - (norm.length % 4));
  return Buffer.from(norm + pad, 'base64');
}

export function bufToB64url(b: Buffer): string {
  return b.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function parseCredentialEntry(entry: string): Credential | null {
  const colon = entry.indexOf(':');
  if (colon < 1) return null;
  const email = entry.slice(0, colon).trim().toLowerCase();
  const algspec = entry.slice(colon + 1).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;

  const parts = algspec.split('|');
  if (parts.length !== 6) return null;
  const [scheme, n, r, p, salt, hash] = parts;
  if (scheme !== 'scrypt') return null;

  const N = Number(n), rr = Number(r), pp = Number(p);
  if (!Number.isInteger(N) || !Number.isInteger(rr) || !Number.isInteger(pp)) return null;
  // Guard against a hostile env var asking for absurd work: an N of 2^30 would
  // be a self-inflicted denial of service on every login attempt.
  if (N < 1024 || N > 1048576 || rr < 1 || rr > 32 || pp < 1 || pp > 16) return null;
  if (N & (N - 1)) return null; // scrypt requires a power of two

  try {
    const saltBuf = b64urlToBuf(salt);
    const hashBuf = b64urlToBuf(hash);
    if (saltBuf.length < 8 || hashBuf.length < 16) return null;
    return { email, N, r: rr, p: pp, salt: saltBuf, hash: hashBuf };
  } catch {
    return null;
  }
}

export function adminCredentials(): Map<string, Credential> {
  const raw = process.env.ADMIN_PASSWORD_HASHES?.trim() ?? '';
  const map = new Map<string, Credential>();
  if (!raw) return map;
  for (const entry of raw.split(';')) {
    const trimmed = entry.trim();
    if (!trimmed) continue;
    const cred = parseCredentialEntry(trimmed);
    if (cred) map.set(cred.email, cred);
  }
  return map;
}

export function adminEmails(): ReadonlySet<string> {
  return new Set(adminCredentials().keys());
}

export function isAdminAuthConfigured(): boolean {
  return adminCredentials().size > 0 && !!process.env.SESSION_SECRET;
}

// ── hashing ─────────────────────────────────────────────────────────────────

export function hashPassword(password: string, params = PARAMS_DEFAULT): { salt: Buffer; hash: Buffer; N: number; r: number; p: number } {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, KEYLEN, { ...params, maxmem: MAXMEM });
  return { salt, hash, ...params };
}

export function formatCredentialEntry(email: string, password: string): string {
  const { salt, hash, N, r, p } = hashPassword(password);
  return `${email.trim().toLowerCase()}:scrypt|${N}|${r}|${p}|${bufToB64url(salt)}|${bufToB64url(hash)}`;
}

// A fixed, non-secret salt and hash used only to make an unknown address cost
// the same as a known one. The value is irrelevant: nothing can match it,
// because it was produced from a random string that is not stored anywhere.
const DUMMY_SALT = Buffer.from('nbcfc-dummy-salt-not-a-secret');
const DUMMY_HASH = Buffer.alloc(KEYLEN, 0x7f);

function verifyAgainst(password: string, salt: Buffer, expected: Buffer, params: { N: number; r: number; p: number }): boolean {
  let derived: Buffer;
  try {
    derived = scryptSync(password, salt, expected.length || KEYLEN, { ...params, maxmem: MAXMEM });
  } catch {
    return false;
  }
  if (derived.length !== expected.length) return false;
  return timingSafeEqual(derived, expected);
}

// ── lockout ─────────────────────────────────────────────────────────────────

const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;
const FAILURE_WINDOW_MS = 30 * 60 * 1000;
const MAX_ENTRIES = 4096;

type Failure = { count: number; first: number; lockUntil: number };
const FAILURES = new Map<string, Failure>();

function pruneFailures(now: number) {
  if (FAILURES.size < MAX_ENTRIES) return;
  for (const [k, v] of FAILURES) {
    if (now - v.first > FAILURE_WINDOW_MS && v.lockUntil < now) FAILURES.delete(k);
  }
}

export function lockRemainingMs(email: string): number {
  const f = FAILURES.get(email.toLowerCase());
  if (!f) return 0;
  const left = f.lockUntil - Date.now();
  return left > 0 ? left : 0;
}

export function recordFailure(email: string): void {
  const now = Date.now();
  pruneFailures(now);
  const key = email.toLowerCase();
  const f = FAILURES.get(key);
  if (!f || now - f.first > FAILURE_WINDOW_MS) {
    FAILURES.set(key, { count: 1, first: now, lockUntil: 0 });
    return;
  }
  f.count += 1;
  if (f.count >= MAX_FAILURES) {
    f.lockUntil = now + LOCK_MS;
    f.count = 0;
    f.first = now;
  }
  FAILURES.set(key, f);
}

export function clearFailures(email: string): void {
  FAILURES.delete(email.toLowerCase());
}

// ── the one entry point ─────────────────────────────────────────────────────

export type VerifyResult =
  | { ok: true; email: string }
  | { ok: false; reason: 'locked' | 'invalid' | 'unconfigured' };

export function verifyAdminPassword(emailRaw: string, password: string): VerifyResult {
  const creds = adminCredentials();
  if (creds.size === 0) return { ok: false, reason: 'unconfigured' };

  const email = (emailRaw || '').trim().toLowerCase();
  if (!email || !password) return { ok: false, reason: 'invalid' };

  if (lockRemainingMs(email) > 0) return { ok: false, reason: 'locked' };

  const cred = creds.get(email);
  const ok = cred
    ? verifyAgainst(password, cred.salt, cred.hash, { N: cred.N, r: cred.r, p: cred.p })
    // Unknown address: same cost, guaranteed no match.
    : (verifyAgainst(password, DUMMY_SALT, DUMMY_HASH, PARAMS_DEFAULT), false);

  if (ok && cred) {
    clearFailures(email);
    return { ok: true, email };
  }

  recordFailure(email);
  return { ok: false, reason: 'invalid' };
}
