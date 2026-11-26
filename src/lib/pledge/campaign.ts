// The building campaign's scope, in one place.
//
// Every figure the pledge page prints comes from this module. A target that is
// typed twice is a target that will disagree with itself, and a barometer that
// disagrees with its own cards is worse than no barometer.
//
// Money is integer cents. Never a float — a float sum drifts, and this is the
// number the congregation reads.

export type ProjectId =
  | 'east-rand-campus'
  | 'coffee-shop'
  | 'guest-experience-centre';

export type CampaignProject = {
  id: ProjectId;
  /** The card's edge number. Ordinal, so the reader can cite a project. */
  index: string;
  name: string;
  targetCents: number;
};

/**
 * The whole campaign. R2,500,000 — 250_000_000 cents.
 */
export const CAMPAIGN_TOTAL_CENTS = 250_000_000;

/**
 * Owner-supplied figures, 26 November 2026.
 *
 * `east-rand-campus`    R1 050 000
 * `coffee-shop`           R670 000
 * `guest-experience-centre` R380 000
 *                       ─────────
 * itemised              R2 100 000
 * stated total          R2 500 000
 * unallocated             R400 000
 *
 * The gap is real and is NOT papered over: `unallocatedCents` below is derived
 * and the page prints it. A bar divided into three parts that does not reach
 * its own stated total is a lie the reader can do the arithmetic on.
 */
export const CAMPAIGN_PROJECTS: CampaignProject[] = [
  {
    id: 'east-rand-campus',
    index: '01',
    name: 'East Rand Campus Church',
    targetCents: 105_000_000,
  },
  {
    id: 'coffee-shop',
    index: '02',
    name: 'Coffee Shop',
    targetCents: 67_000_000,
  },
  {
    id: 'guest-experience-centre',
    index: '03',
    name: 'Guest Experience Centre',
    targetCents: 38_000_000,
  },
];

/** Sum of the three named targets. Derived, never typed. */
export const ITEMISED_CENTS = CAMPAIGN_PROJECTS.reduce(
  (sum, p) => sum + p.targetCents,
  0
);

/** What the stated total holds that no project has been given yet. */
export const UNALLOCATED_CENTS = Math.max(
  0,
  CAMPAIGN_TOTAL_CENTS - ITEMISED_CENTS
);

/**
 * The EFT reference for this campaign. Money that arrives without it cannot be
 * allocated, so it is stored once and printed wherever a transfer is described.
 */
export const CAMPAIGN_REFERENCE = 'Renovations';

export function projectById(id: string | null | undefined): CampaignProject | undefined {
  if (!id) return undefined;
  return CAMPAIGN_PROJECTS.find((p) => p.id === id);
}

export function isProjectId(value: unknown): value is ProjectId {
  return (
    typeof value === 'string' &&
    CAMPAIGN_PROJECTS.some((p) => p.id === value)
  );
}
