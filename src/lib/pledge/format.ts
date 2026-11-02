// Rand cents ⇄ display string.
//
// One source of truth for "R30,000" formatting. Imported by the API totals
// responses and by the React components for SSR↔CSR parity.

export function formatRand(cents: number): string {
  if (!Number.isFinite(cents) || cents < 0) cents = 0;
  const rands = Math.floor(cents / 100);
  return 'R' + rands.toLocaleString('en-ZA');
}

export function formatRandPrecise(cents: number): string {
  if (!Number.isFinite(cents) || cents < 0) cents = 0;
  const rands = Math.floor(cents / 100);
  return 'R' + rands.toLocaleString('en-ZA');
}

export function percentage(cents: number, goalCents: number): { overZero: boolean; pct: number; overTarget: boolean } {
  if (!goalCents || goalCents <= 0) return { overZero: false, pct: 0, overTarget: false };
  const ratio = cents / goalCents;
  return {
    overZero: cents > 0,
    pct: Math.max(0, Math.min(1.1, ratio)),
    overTarget: cents > goalCents,
  };
}

export function percentageLabel(cents: number, goalCents: number): string {
  if (!goalCents || goalCents <= 0) return '0%';
  const pct = (cents / goalCents) * 100;
  if (pct >= 100) return `${pct.toFixed(0)}% — over target`;
  if (pct <= 0) return '0%';
  return `${pct.toFixed(1).replace(/\.0$/, '')}%`;
}
