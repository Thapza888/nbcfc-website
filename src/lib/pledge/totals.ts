// Read the public totals bundle for the barometer pair.
//
// Recomputed on every call. Reads from Prisma. The /api/pledge/public route
// caches this for 15 seconds at the edge — long enough to absorb a pledge
// burst, short enough that the barometer tracks real state.

import { prisma } from '../prisma';

export type PublicTotals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
};

export async function getCampaignSettings() {
  return prisma.campaignSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: { id: 'default' },
  });
}

export async function getPublicTotals(): Promise<PublicTotals> {
  const [settings, sum, count] = await Promise.all([
    getCampaignSettings(),
    prisma.pledge.aggregate({
      _sum: { totalCents: true },
      where: { deletedAt: null },
    }),
    prisma.pledge.count({ where: { deletedAt: null } }),
  ]);
  return {
    pledgedCents: sum._sum.totalCents ?? 0,
    receivedCents: settings.receivedCents,
    goalCents: settings.goalCents,
    pledgeCount: count,
    receivedUpdatedAt: settings.receivedUpdatedAt
      ? settings.receivedUpdatedAt.toISOString()
      : null,
  };
}
