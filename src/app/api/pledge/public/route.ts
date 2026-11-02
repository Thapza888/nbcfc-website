// GET /api/pledge/public — barometer totals, no auth.
//
// Cached at the edge for 15 seconds. Pledges are write-rare; reads are common.
// The cache duration is short enough that the barometer still tracks new
// pledges visibly.

import { NextResponse } from 'next/server';
import { getPublicTotals } from '../../../../lib/pledge/totals';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const totals = await getPublicTotals();
    return NextResponse.json(
      totals,
      {
        headers: {
          'Cache-Control': 'public, max-age=15, stale-while-revalidate=60',
        },
      }
    );
  } catch (err) {
    console.error('[pledge/public] error:', err);
    return NextResponse.json(
      {
        pledgedCents: 0,
        receivedCents: 0,
        goalCents: 0,
        pledgeCount: 0,
        receivedUpdatedAt: null,
        error: 'unavailable',
      },
      { status: 503 }
    );
  }
}
