// Website Health Console — the checker.
//
// Input: the fixed manifest in ./manifest.ts. Output: one result per entry,
// each with a real HTTP status measured right now.
//
// Rules that matter:
//   • The fetcher only ever sees URLs from the manifest (plus the site's own
//     sermon catalogue). No visitor input reaches it. That is the whole reason
//     this cannot be turned into a server-side request forgery.
//   • Redirects are followed by hand, so the console can report the chain
//     ("301 → /new-believers → 200") rather than a single opaque code.
//   • A well-known bot wall (401/403/429 from an outside site) is reported as
//     "protected", not "broken". We do not cry wolf about Facebook on the
//     owner's screen.
//   • Bounded concurrency and a per-request timeout, so one dead host does not
//     stall the whole run.
//
// Server-only. Never import this from a client component.

import { MANIFEST, type ManifestEntry, type ManifestGroup } from './manifest';
import { getCuratedSermons } from '../sermon-catalogue';
import type { CheckOutcome, CheckResult, StatusGroupInfo, StatusPayload, StatusSummary } from './types';
import { isIP } from 'node:net';
import { lookup } from 'node:dns/promises';

export type { CheckOutcome, CheckResult, StatusGroupInfo, StatusPayload, StatusSummary } from './types';

const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const TIMEOUT_MS = 10000;
const MAX_HOPS = 6;
const CONCURRENCY = 10;
const SLOW_MS = 3500;
const CACHE_TTL_MS = 90_000;
const SERMON_DETAIL_LIMIT = 25;
// A hard ceiling on how long one sweep may run, so a wall of hanging hosts can
// never run the serverless function past its maxDuration. The real sweep takes
// ~9 s; this is the safety net.
const DEADLINE_MS = 45_000;

const FALLBACK_ORIGIN = 'https://www.nbcfc.co.za';

// ── SSRF guard ───────────────────────────────────────────────────────────────
// The initial URL comes from the fixed manifest and is trusted. A redirect
// `Location` is not: a third-party host could answer with a 3xx pointing at
// 127.0.0.1, the cloud metadata endpoint, or an RFC-1918 address. Every hop is
// therefore re-validated before it is fetched: scheme must be http(s), the
// host must not be a literal private/loopback address or a known metadata
// name, and — for redirect targets — the hostname must not RESOLVE to a private
// address. Anything else is refused and reported, never fetched.

const BLOCKED_HOSTS = new Set([
  'localhost',
  'metadata',
  'metadata.google.internal',
  '100.100.100.200',
  '169.254.169.254',
]);

function isPrivateAddress(ip: string): boolean {
  const kind = isIP(ip);
  if (kind === 4) {
    const p = ip.split('.').map(Number);
    if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
    if (p[0] === 0 || p[0] === 10 || p[0] === 127) return true;
    if (p[0] === 169 && p[1] === 254) return true; // link-local incl. metadata
    if (p[0] === 172 && p[1] >= 16 && p[1] <= 31) return true;
    if (p[0] === 192 && p[1] === 168) return true;
    if (p[0] === 100 && p[1] >= 64 && p[1] <= 127) return true; // CGNAT
    return false;
  }
  if (kind === 6) {
    const a = ip.toLowerCase();
    if (a === '::1' || a === '::') return true;
    if (a.startsWith('fe80') || a.startsWith('fc') || a.startsWith('fd')) return true;
    if (a.startsWith('::ffff:')) return isPrivateAddress(a.slice(7));
    return false;
  }
  // Not an IP at all — treat as unsafe.
  return true;
}

function hostIsForbidden(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/\.$/, '');
  if (BLOCKED_HOSTS.has(h)) return true;
  if (h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) return true;
  if (isIP(h)) return isPrivateAddress(h);
  return false;
}

async function hostResolvesPrivate(hostname: string): Promise<boolean> {
  if (isIP(hostname)) return isPrivateAddress(hostname);
  try {
    const addrs = await lookup(hostname, { all: true });
    return addrs.some((a) => isPrivateAddress(a.address));
  } catch {
    return true; // cannot resolve → the fetch would fail anyway; refuse on redirects
  }
}

/** Returns a safe absolute URL, or null if the hop must not be fetched. */
async function assertSafeUrl(raw: string, isRedirect: boolean, trustedHost: string | null): Promise<string | null> {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  // The operator-set site origin is trusted (it comes from env, which no
  // visitor can influence), so it is exempt from the private-address rules.
  // This is what lets a local `STATUS_SITE_URL=http://localhost:3100` work and
  // what makes same-origin redirects (`/x → /y`) pass. Third-party redirect
  // targets are NOT exempt and are guarded below.
  if (trustedHost && u.hostname.toLowerCase() === trustedHost) return u.toString();
  if (hostIsForbidden(u.hostname)) return null;
  // Resolving costs a DNS call; only redirect targets need it (initial hosts
  // are trusted manifest values), which keeps the common path fast.
  if (isRedirect && (await hostResolvesPrivate(u.hostname))) return null;
  return u.toString();
}

/** Normalise whatever host we were given into a bare origin. */
export function resolveOrigin(preferred?: string | null): string {
  const raw =
    (preferred && preferred.trim()) ||
    process.env.STATUS_SITE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    FALLBACK_ORIGIN;
  try {
    const u = new URL(raw);
    return `${u.protocol}//${u.host}`;
  } catch {
    return FALLBACK_ORIGIN;
  }
}

function absoluteUrl(entry: Pick<ManifestEntry, 'path' | 'url'>, origin: string): string | null {
  if (entry.url) return entry.url;
  if (entry.path) {
    try {
      return new URL(entry.path, origin).toString();
    } catch {
      return null;
    }
  }
  return null;
}

function classify(entry: Pick<ManifestEntry, 'kind' | 'expect'>, status: number | null, chain: string[]): CheckOutcome {
  if (status === null) return 'error';
  if (status >= 200 && status < 300) return chain.length > 0 ? 'redirect' : 'ok';
  if (entry.expect?.includes(status)) return 'ok';
  if (entry.kind === 'external' || entry.kind === 'music' || entry.kind === 'payment') {
    // A bot wall, not breakage. Social platforms answer an automated GET with
    // 400/403/406/429 while serving a real person the page (verified by hand:
    // facebook.com/nbcfccitychurch renders fully). A genuinely wrong URL gives
    // 404 — which still counts as broken — so treating these four as
    // "protected" does not hide a dead link, it stops false alarms.
    if (status === 400 || status === 401 || status === 403 || status === 406 || status === 429) return 'protected';
  }
  return 'broken';
}

type Probe = { status: number | null; chain: string[]; finalUrl: string; blocked?: boolean };

async function probe(url: string, kind: ManifestEntry['kind'], trustedHost: string | null): Promise<Probe> {
  const chain: string[] = [];
  let current = url;

  const firstSafe = await assertSafeUrl(url, false, trustedHost);
  if (!firstSafe) return { status: null, chain, finalUrl: url, blocked: true };

  for (let hop = 0; hop < MAX_HOPS; hop += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let res: Response;
    try {
      res = await fetch(current, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        cache: 'no-store',
        headers: {
          'user-agent': USER_AGENT,
          accept: '*/*',
          // Ask for a single byte of binary files so a 12 MB PDF is not pulled
          // down just to learn it exists. Servers that ignore Range still work.
          ...(kind === 'file' ? { range: 'bytes=0-0' } : {}),
        },
      });
    } finally {
      clearTimeout(timer);
    }

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location');
      if (!location) return { status: res.status, chain, finalUrl: current };
      let next: string;
      try {
        next = new URL(location, current).toString();
      } catch {
        return { status: res.status, chain, finalUrl: current };
      }
      if (chain.includes(next)) return { status: res.status, chain, finalUrl: current };
      const safe = await assertSafeUrl(next, true, trustedHost);
      if (!safe) return { status: res.status, chain, finalUrl: current, blocked: true };
      chain.push(next);
      current = safe;
      continue;
    }

    return { status: res.status, chain, finalUrl: current };
  }

  return { status: null, chain, finalUrl: current };
}

async function checkOne(
  entry: ManifestEntry & { group: string; groupLabel: string },
  origin: string,
  trustedHost: string | null,
  deadline: number
): Promise<CheckResult> {
  const url = absoluteUrl(entry, origin);
  const bare: Omit<CheckResult, 'outcome' | 'ok' | 'status' | 'chain' | 'finalUrl' | 'ms'> = {
    id: entry.id,
    label: entry.label,
    group: entry.group,
    groupLabel: entry.groupLabel,
    kind: entry.kind,
    url: url ?? '',
    requested: url ?? '',
  };

  if (!url) {
    return { ...bare, status: null, outcome: 'error', ok: false, chain: [], finalUrl: '', ms: 0, note: 'No URL configured.' };
  }

  if (Date.now() > deadline) {
    return { ...bare, status: null, outcome: 'error', ok: false, chain: [], finalUrl: url, ms: 0, note: 'Not checked — the sweep reached its time budget.' };
  }

  const started = Date.now();
  try {
    const { status, chain, finalUrl, blocked } = await probe(url, entry.kind, trustedHost);
    const ms = Date.now() - started;
    if (blocked) {
      return {
        ...bare,
        status,
        outcome: 'error',
        ok: false,
        chain,
        finalUrl,
        ms,
        note: 'Redirect target was not followed — it points at a private, loopback or unsupported address.',
      };
    }
    const outcome = classify(entry, status, chain);
    const notes = [entry.note, ms > SLOW_MS ? `slow (${ms}ms)` : ''].filter(Boolean);
    return {
      ...bare,
      status,
      outcome,
      ok: outcome !== 'broken' && outcome !== 'error',
      chain,
      finalUrl,
      ms,
      note: notes.length ? notes.join(' · ') : undefined,
    };
  } catch (err) {
    const reason = err instanceof Error && err.name === 'AbortError' ? 'timed out' : 'could not reach';
    return {
      ...bare,
      status: null,
      outcome: 'error',
      ok: false,
      chain: [],
      finalUrl: url,
      ms: Date.now() - started,
      note: `Check ${reason}.`,
    };
  }
}

async function pool<T>(items: T[], limit: number, worker: (item: T, index: number) => Promise<void>): Promise<void> {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, Math.max(items.length, 1)) }, async () => {
    while (true) {
      const index = cursor;
      cursor += 1;
      if (index >= items.length) return;
      await worker(items[index], index);
    }
  });
  await Promise.all(runners);
}

function sermonGroup(): ManifestGroup | null {
  try {
    const sermons = getCuratedSermons().slice(0, SERMON_DETAIL_LIMIT);
    if (sermons.length === 0) return null;
    return {
      id: 'sermon-pages',
      label: 'Sermon pages',
      blurb: 'The individual sermon pages listed in the sitemap. Broken ones mean an archive entry is dead.',
      entries: sermons.map((s) => ({
        id: `sermon-${s.id}`,
        label: s.title || `Sermon ${s.id}`,
        path: `/sermons/${s.id}`,
        kind: 'page' as const,
      })),
    };
  } catch {
    return null;
  }
}

function buildEntries(): { groups: StatusGroupInfo[]; flat: Array<ManifestEntry & { group: string; groupLabel: string }> } {
  const groups: StatusGroupInfo[] = [];
  const flat: Array<ManifestEntry & { group: string; groupLabel: string }> = [];

  const push = (group: ManifestGroup) => {
    groups.push({ id: group.id, label: group.label, blurb: group.blurb });
    for (const entry of group.entries) {
      flat.push({ ...entry, group: group.id, groupLabel: group.label });
    }
  };

  for (const group of MANIFEST) push(group);
  const sermons = sermonGroup();
  if (sermons) push(sermons);

  return { groups, flat };
}

function summarise(results: CheckResult[]): StatusSummary {
  return {
    total: results.length,
    ok: results.filter((r) => r.outcome === 'ok').length,
    redirects: results.filter((r) => r.outcome === 'redirect').length,
    protectedOk: results.filter((r) => r.outcome === 'protected').length,
    broken: results.filter((r) => r.outcome === 'broken').length,
    errors: results.filter((r) => r.outcome === 'error').length,
    slow: results.filter((r) => r.ms > SLOW_MS).length,
  };
}

let CACHE: { at: number; payload: StatusPayload } | null = null;

/**
 * Run every check. `maxAgeMs` returns a recent cached payload when one is
 * fresh enough — the daily cron always passes 0; the console passes a small
 * window so repeated page loads do not hammer the site.
 */
export async function runChecks(opts: { origin?: string | null; maxAgeMs?: number } = {}): Promise<StatusPayload> {
  const maxAgeMs = opts.maxAgeMs ?? CACHE_TTL_MS;
  if (CACHE && Date.now() - CACHE.at < maxAgeMs) return CACHE.payload;

  const origin = resolveOrigin(opts.origin);
  const trustedHost = (() => {
    try {
      return new URL(origin).hostname.toLowerCase();
    } catch {
      return null;
    }
  })();
  const { groups, flat } = buildEntries();
  const started = Date.now();
  const deadline = started + DEADLINE_MS;

  const results: CheckResult[] = new Array(flat.length);
  await pool(flat, CONCURRENCY, async (entry, index) => {
    results[index] = await checkOne(entry, origin, trustedHost, deadline);
  });

  const payload: StatusPayload = {
    generatedAt: new Date().toISOString(),
    origin,
    durationMs: Date.now() - started,
    summary: summarise(results),
    groups,
    results,
  };

  CACHE = { at: Date.now(), payload };
  return payload;
}

/** For tests: drop the in-memory cache. */
export function clearCheckCache(): void {
  CACHE = null;
}
