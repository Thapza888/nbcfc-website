// POST /api/admin/pledge/wipe-tests
//
// Soft-deletes every pledge. Use pre-launch to clear test data. The barometer
// totals drop to R0 because they only sum `deletedAt IS NULL` rows.
//
// Requires the admin to type the literal "WIPE" in the body so a stray click
// can't zero out the campaign.

import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { requireAdmin } from '../../_guard';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const body = (await req.json().catch(() => null)) as { confirm?: string } | null;
  if (!body || body.confirm !== 'WIPE') {
    return NextResponse.json(
      { error: 'Confirmation token required. Refusing to wipe pledges without the literal "WIPE" string.' },
      { status: 400 }
    );
  }

  try {
    const result = await prisma.pledge.updateMany({
      where: { deletedAt: null },
      data: { deletedAt: new Date() },
    });
    return NextResponse.json({ ok: true, softDeleted: result.count });
  } catch (err) {
    console.error('[admin/pledge/wipe-tests] error:', err);
    return NextResponse.json({ error: 'Wipe failed.' }, { status: 500 });
  }
}
