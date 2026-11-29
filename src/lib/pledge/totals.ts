// Read the public totals bundle for the barometer pair.
//
// Recomputed on every call. Reads from Prisma. The /api/pledge/public route
// caches this for 15 seconds at the edge — long enough to absorb a pledge
// burst, short enough that the barometer tracks real state.
//
// Per-project figures are computed here too, so the cards and the campaign
// instrument can never read from two different sums.

import { prisma } from '../prisma';

export type PublicTotals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
  /**
   * Pledged cents keyed by campaign project id. Deliberately a partial record:
   * a project with no pledges is absent, not zero, so "we have not read this
   * project" and "this project has nothing" are not the same value.
   */
  byProject: Record<string, number>;
  /** Pledged cents that name no project. Always `pledgedCents` minus the parts. */
  unallocatedCents: number;
};

export async function getCampaignSettings() {
  return prisma.campaignSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: { id: 'default' },
  });
}

/**
 * Pledged totals grouped by project.
 *
 * Wrapped on its own because this is the one query that depends on a column
 * added after the table was first created. If the database has not had the
 * `project` migration applied yet, the whole endpoint must still answer with
 * the figures it can prove — not 500 and take the campaign barometer offline
 * with it. A failure here therefore degrades to "nothing is allocated", which
 * is exactly what an unmigrated database contains.
 */
async function getPledgedByProject(): Promise<Record<string, number>> {
  try {
    const grouped = await prisma.pledge.groupBy({
      by: ['project'],
      where: { deletedAt: null, project: { not: null } },
      _sum: { totalCents: true },
    });
    const out: Record<string, number> = {};
    for (const row of grouped) {
      if (row.project) out[row.project] = row._sum.totalCents ?? 0;
    }
    return out;
  } catch (err) {
    console.error(
      '[pledge] per-project totals unavailable — is the 20261126120000_add_pledge_project migration applied?',
      (err as Error)?.message ?? err
    );
    return {};
  }
}

export async function getPublicTotals(): Promise<PublicTotals> {
  const [settings, sum, count, byProject] = await Promise.all([
    getCampaignSettings(),
    prisma.pledge.aggregate({
      _sum: { totalCents: true },
      where: { deletedAt: null },
    }),
    prisma.pledge.count({ where: { deletedAt: null } }),
    getPledgedByProject(),
  ]);

  // Pledges recorded outside this system are added, never substituted: the
  // office can hold a promise the form never saw, and both are promises.
  const pledgedCents = (sum._sum.totalCents ?? 0) + settings.pledgedBaselineCents;
  const allocated = Object.values(byProject).reduce((a, b) => a + b, 0);

  return {
    pledgedCents,
    receivedCents: settings.receivedCents,
    goalCents: settings.goalCents,
    pledgeCount: count,
    receivedUpdatedAt: settings.receivedUpdatedAt
      ? settings.receivedUpdatedAt.toISOString()
      : null,
    byProject,
    unallocatedCents: Math.max(0, pledgedCents - allocated),
  };
}
