// Website Health Console — the read-only share token.
//
// The owner shares one link with management. The token in that link is a
// server-only secret (`STATUS_VIEW_TOKEN`); possession of it grants *viewing*
// the health report and nothing else. It cannot run an admin action, and it is
// compared in constant time so the link cannot be guessed a character at a
// time.
//
// If the variable is unset or too short, the shareable page is disabled
// entirely rather than running with a weak token.

import { timingSafeEqual } from 'node:crypto';

const MIN_TOKEN_LENGTH = 16;

export function viewToken(): string {
  return (process.env.STATUS_VIEW_TOKEN || '').trim();
}

export function isViewConfigured(): boolean {
  return viewToken().length >= MIN_TOKEN_LENGTH;
}

export function viewTokenMatches(candidate: string | null | undefined): boolean {
  const expected = viewToken();
  if (expected.length < MIN_TOKEN_LENGTH) return false;

  const provided = (candidate || '').trim();
  if (!provided) {
    // Equal-length compare against a throwaway buffer keeps timing flat even
    // when nothing was supplied.
    timingSafeEqual(Buffer.from(expected), Buffer.from(expected));
    return false;
  }

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    timingSafeEqual(b, Buffer.alloc(b.length));
    return false;
  }
  return timingSafeEqual(a, b);
}
