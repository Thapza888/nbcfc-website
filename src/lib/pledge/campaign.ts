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
  /** Short name, as the church names it on a poster. No "Renovation" suffix:
      the document's accounting labels are not what a person reads on a card. */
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
 * Figures from the church's "2027 Vision" document, supplied 26 November 2026.
 *
 *   East Rand Campus Church     R1 450 000.00   (R1 050 000 + the R400 000)
 *   Coffee Shop                   R670 000.00   why: family / community / relationships
 *   Guest Experience Center       R380 000.00   why: souls
 *                              ─────────────
 *   total                       R2 500 000
 *
 * The document itemises R1 050 000, R670 000 and R380 000 and lists the East Rand
 * Campus Church under its own heading with no figure. The owner's clarifications:
 * the campus and the "Church Renovation" are ONE thing, not two; and the
 * remaining R400 000 belongs to it. So the campus carries R1 450 000 as a single
 * figure and the three targets now add to the stated total exactly.
 *
 * The document calls the second line "Coffee Shop Renovation". The owner's
 * instruction is to use the short names and drop the word "Renovation" from the
 * cards, so the card names are the names on a poster, not the accounting labels.
 */
export const CAMPAIGN_PROJECTS: CampaignProject[] = [
  {
    id: 'east-rand-campus',
    name: 'East Rand Campus Church',
    targetCents: 145_000_000,
  },
  {
    id: 'coffee-shop',
    name: 'Coffee Shop',
    why: 'Family, community, relationships.',
    targetCents: 67_000_000,
  },
  {
    id: 'guest-experience-centre',
    name: 'Guest Experience Center',
    why: 'Souls. Every person deserves the best experience at NBCFC, because they matter to God — and we want to do everything we can to get them back to church.',
    targetCents: 38_000_000,
  },
];

/** Sum of the named targets. Derived, never typed. */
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
