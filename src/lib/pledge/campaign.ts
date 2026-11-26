// The building campaign's scope, in one place.
//
// Every figure the pledge page prints comes from this module. A target that is
// typed twice is a target that will disagree with itself, and a barometer that
// disagrees with its own cards is worse than no barometer.
//
// Money is integer cents. Never a float — a float sum drifts, and this is the
// number the congregation reads.

export type ProjectId =
  | 'church-renovation'
  | 'coffee-shop-renovation'
  | 'guest-experience-centre';

export type CampaignProject = {
  id: ProjectId;
  /** The card's edge number. Ordinal, so the reader can cite a project. */
  index: string;
  name: string;
  /**
   * The church's own answer to "why this one". Quoted from the 2027 Vision
   * document, not written here. Absent where the document gives none — an empty
   * card is better than an invented sentence about money.
   */
  why?: string;
  targetCents: number;
};

/**
 * The whole campaign. R2,500,000 — 250_000_000 cents.
 */
export const CAMPAIGN_TOTAL_CENTS = 250_000_000;

/**
 * Figures and names from the church's "2027 Vision" document, supplied 26
 * November 2026:
 *
 *   Church Renovation        R1 050 000.00
 *   Coffee Shop Renovation     R670 000.00   why: family / community / relationships
 *   Guest Experience Center    R380 000.00   why: souls
 *                            ─────────────
 *   itemised                 R2 100 000
 *   stated total             R2 500 000
 *   unallocated                R400 000
 *
 * The same document carries a separate "BIG ANNOUNCEMENT" — East Rand Campus
 * Church — with no figure against it. That is why the first project is the
 * Church Renovation and not the campus: the campus is not one of the three
 * amounts, and printing it against R1 050 000 was wrong.
 *
 * The R400 000 gap is real and is NOT papered over: `unallocatedCents` below is
 * derived and the page prints it. A bar divided into three parts that does not
 * reach its own stated total is a lie the reader can do the arithmetic on.
 */
export const CAMPAIGN_PROJECTS: CampaignProject[] = [
  {
    id: 'church-renovation',
    index: '01',
    name: 'Church Renovation',
    targetCents: 105_000_000,
  },
  {
    id: 'coffee-shop-renovation',
    index: '02',
    name: 'Coffee Shop Renovation',
    why: 'Family, community, relationships.',
    targetCents: 67_000_000,
  },
  {
    id: 'guest-experience-centre',
    index: '03',
    name: 'Guest Experience Centre',
    why: 'Souls. Every person deserves the best experience at NBCFC, because they matter to God — and we want to do everything we can to get them back to church.',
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
