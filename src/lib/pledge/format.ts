// Rand cents ⇄ display string, and the one place the barometer's maths lives.
//
// Imported by both the API totals responses and the React components, so the
// server-rendered figure and the client-animated figure can never drift.

/**
 * The campaign goal until the database answers.
 *
 * R2,000,000 — 200_000_000 cents. This was previously written `200_000_00`
 * in the component, which is 20_000_000: a factor of ten low, so every visitor
 * saw a R200 000 goal on first paint. Kept here, in the one module both the
 * client components and the admin panel import, so it cannot be transcribed
 * wrongly twice. `prisma/schema.prisma` carries the same figure as the column
 * default and this must match it.
 */
export const DEFAULT_GOAL_CENTS = 200_000_000;

/**
 * Rand cents → "R12 345". Whole Rands: the brand voice writes plain Rand and a
 * construction fund does not advertise cents.
 */
export function formatRand(cents: number): string {
  const safe = Number.isFinite(cents) && cents > 0 ? cents : 0;
  return 'R' + Math.floor(safe / 100).toLocaleString('en-ZA');
}

/**
 * Fill geometry for a barometer.
 *
 * `pct` is the *drawn* width as a 0–1 fraction and is capped at 1: the rail
 * maps 0 → goal, so the end of the rail is the goal line and the fill can never
 * overflow it. DESIGN.md §1: "fill width is clamp(min 100% max, pledged/goal)".
 *
 * An over-target campaign is therefore expressed by `overTarget` — which the
 * component turns into warning-coloured copy reading "— over target" — never by
 * a bar that runs off the end of its own track.
 */
export function percentage(
  cents: number,
  goalCents: number
): { overZero: boolean; pct: number; overTarget: boolean } {
  if (!goalCents || goalCents <= 0) return { overZero: false, pct: 0, overTarget: false };
  return {
    overZero: cents > 0,
    pct: Math.max(0, Math.min(1, cents / goalCents)),
    overTarget: cents > goalCents,
  };
}

/**
 * The honest percentage label. Never says "100%" for 87%, never hides an
 * overshoot: past the goal it states the real figure and names the state in
 * words, so the over-target signal is not carried by colour alone.
 */
export function percentageLabel(cents: number, goalCents: number): string {
  if (!goalCents || goalCents <= 0) return '0%';
  const pct = (cents / goalCents) * 100;
  if (pct <= 0) return '0%';
  if (pct > 100) return `${Math.round(pct)}% — over target`;
  if (pct >= 99.95) return '100%';
  return `${pct.toFixed(1).replace(/\.0$/, '')}%`;
}
