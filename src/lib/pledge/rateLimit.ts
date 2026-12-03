// In-memory rate limiter, keyed by arbitrary string.
//
// Two policies are exposed:
//   • `perIP` — protect against anonymous DDoS. Window 15 min, 10 requests.
//   • `perEmail` — protect against per-account flooding. Window 1 hour, 20 hits.
//
// Process-local. Multi-instance deployments need a Redis/Postgres-backed
// implementation; the interface here does not change.

type Bucket = { first: number; count: number };

const BUCKETS: Map<string, Bucket> = new Map();

function check(key: string, windowMs: number, max: number): boolean {
  const now = Date.now();
  const b = BUCKETS.get(key) ?? { first: now, count: 0 };
  if (now - b.first > windowMs) {
    b.first = now;
    b.count = 0;
  }
  b.count += 1;
  BUCKETS.set(key, b);
  return b.count <= max;
}

export const rateLimit = {
  perIP(ip: string): boolean {
    return check(`ip:${ip}`, 15 * 60 * 1000, 10);
  },
  perEmail(email: string): boolean {
    return check(`email:${email.toLowerCase()}`, 60 * 60 * 1000, 20);
  },
  perAdminEmail(email: string): boolean {
    return check(`adm:${email.toLowerCase()}`, 60 * 60 * 1000, 5);
  },
  // Sign-in attempts from one address. Deliberately tighter than the public
  // pledge limiter: an unauthenticated POST that tests a secret deserves less
  // patience than a form a congregation is meant to fill in.
  perLoginIP(ip: string): boolean {
    return check(`login-ip:${ip}`, 15 * 60 * 1000, 20);
  },
  perIPHard(ip: string): boolean {
    return check(`ip-hard:${ip}`, 60 * 60 * 1000, 60);
  },
  // The health console. One request per "Check everything" press, but a shared
  // read-only link can be opened by several people at once, so the ceiling is
  // generous while still bounding an abused link.
  perStatusIP(ip: string): boolean {
    return check(`status:${ip}`, 60 * 1000, 60);
  },
};
