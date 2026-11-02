// GET /api/pledge/public — barometer totals, no auth.
//
// Caching policy is deliberately asymmetric:
//   • `max-age=0`  — the browser never serves a stale copy. This is the
//     difference between a barometer that climbs during a service and one
//     that lies for 15 seconds. Verified: with `max-age=15`, a pledge that
//     landed two seconds ago was still invisible to the next reader.
//   • `s-maxage=15` — the CDN absorbs a pledge burst behind one origin hit.
//   • `stale-while-revalidate=30` — a stalled origin still answers fast.
//
// Pledges are write-rare and the response is a six-field JSON object, so the
// origin cost of not caching in the browser is negligible.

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
          'Cache-Control': 'public, max-age=0, s-maxage=15, stale-while-revalidate=30',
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
