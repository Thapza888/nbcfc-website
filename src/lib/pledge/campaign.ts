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

/**
 * A photograph of the thing the money buys. `base` is the file prefix in
 * /public/images; two crops exist per photo — a square for the desktop triptych
 * and a 16:10 for phones — at 400 and 800 pixels wide. Alt text describes what
 * is visible, never what the project is for.
 *
 * `base` carries a version suffix (`-v2`, `-v3`, …) that is bumped every time
 * the underlying photograph changes. A swapped photograph reused under its old
 * name is invisible: the CDN, the browser cache and the person looking at the
 * screen all keep serving the previous bytes, and the only sane conclusion is
 * that the change never happened. The suffix makes a swap a new URL, so a stale
 * copy cannot exist and the file on screen can be named.
 */
export type CampaignPhoto = {
  base: string;
  alt: string;
};

export type CampaignProject = {
  id: ProjectId;
  /** Short name, as the church names it on a poster. No "Renovation" suffix:
      the document's accounting labels are not what a person reads on a card. */
  name: string;
  photo: CampaignPhoto;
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
 *   campaign                    R2 500 000
 *
 * The document itemises R1 050 000, R670 000 and R380 000 and lists the East Rand
 * Campus Church under its own heading with no figure. The owner's clarifications:
 * the campus and the "Church Renovation" are ONE thing, not two, and the
 * remaining R400 000 belongs to that same thing. So the campus carries the two
 * added together, R1 450 000, and the three targets add to the stated total
 * exactly. `UNALLOCATED_CENTS` is therefore zero.
 *
 * The figure has been moved more than once in both directions; the owner's final
 * word is this one. The document is an internal accounting artefact and cannot
 * settle which of its lines are the same thing — only the owner can, and this is
 * where the answer is recorded so it is not re-guessed.
 *
 * The document calls the second line "Coffee Shop Renovation". The owner's
 * instruction is to use the short names and drop the word "Renovation" from the
 * page, so these names are the names on a poster, not the accounting labels.
 */
export const CAMPAIGN_PROJECTS: CampaignProject[] = [
  {
    id: 'east-rand-campus',
    name: 'East Rand Campus Church',
    photo: {
      base: 'pledge-card-east-rand-campus-v2',
      alt: 'The church\u2019s NBCFC sign standing vertically on the wall, half in evening sun and half in shade.',
    },
    // Draft copy, awaiting the church's approval. It says what the money buys
    // here: room. The other two panels answer "why" in the church's own words;
    // this one had none, and a photographed panel with no sentence under it read
    // as unfinished beside the two that had one.
    why: 'Our home. Room to worship, and room for the people God is bringing.',
    targetCents: 145_000_000,
  },
  {
    id: 'coffee-shop',
    name: 'Coffee Shop',
    photo: {
      base: 'pledge-card-coffee-shop-v2',
      alt: 'A timber-clad coffee shop at dusk: a lit menu board, a round Westside Coffee sign, and tables on a paved terrace beneath a slatted roof.',
    },
    why: 'Family, community, relationships.',
    targetCents: 67_000_000,
  },
  {
    id: 'guest-experience-centre',
    name: 'Guest Experience Center',
    photo: {
      base: 'pledge-card-guest-experience-v3',
      alt: 'A lounge behind a black-framed glass wall: a green living wall behind a long sofa, cafe tables and chairs, and a coffee counter in the left corner.',
    },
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
 *
 * The office matches on `Vision 27`; the donor's own name sits in front of it —
 * "Thapelo Vision 27" — so one line identifies both the giver and the campaign.
 * The copy button copies `Vision 27` alone, because a placeholder pasted
 * literally ("Name + Vision 27") would tell the office nothing about who gave.
 */
export const CAMPAIGN_REFERENCE = 'Vision 27';

/**
 * The pledge terms a person may choose, in months. The form offers exactly
 * these three and the server accepts exactly these three — a term that only
 * exists in the browser is a term the ledger cannot explain.
 */
export const PLEDGE_TERMS = [3, 6, 12] as const;

export type PledgeTerm = (typeof PLEDGE_TERMS)[number];

/**
 * The reference a giver types into their bank transfer, exactly as the owner
 * specifies it: the giver's name, a plus sign, then the campaign.
 *
 *   Sipho + Vision 27
 *
 * The plus is not decoration and it is not optional — it is the instruction.
 * The office sorts transfers by it, and a reference of "Vision 27" alone does
 * not say who gave.
 */
export const CAMPAIGN_REFERENCE_FORMAT = 'Name + Vision 27';

/** One worked example of the format, for the note under the bank rows. */
export const CAMPAIGN_REFERENCE_EXAMPLE = 'Sipho + Vision 27';

/** The default the form opens on: the campaign's own span. */
export const DEFAULT_PLEDGE_TERM: PledgeTerm = 12;

export function isPledgeTerm(value: unknown): value is PledgeTerm {
  return (
    typeof value === 'number' &&
    (PLEDGE_TERMS as readonly number[]).includes(value)
  );
}

/** Whole cents for a monthly amount over a stated term. Never trusted from the client. */
export function pledgeTotalCents(monthlyCents: number, months: PledgeTerm): number {
  return monthlyCents * months;
}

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
