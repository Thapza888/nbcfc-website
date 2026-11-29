// /api/admin/campaign — read or update the CampaignSettings singleton.
// Goal and received totals are stored in cents (Int) to avoid float drift on
// sums.

import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { requireAdmin } from '../_guard';
import { getCampaignSettings } from '../../../../lib/pledge/totals';

export const dynamic = 'force-dynamic';

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;
  const settings = await getCampaignSettings();
  return NextResponse.json({ settings });
}

type PutBody = {
  goalCents?: number;
  receivedCents?: number;
  pledgedBaselineCents?: number;
  pledgeHeading?: string;
  pledgeBody?: string;
  pledgeHeroImageUrl?: string;
};

export async function PUT(req: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const body = (await req.json().catch(() => null)) as PutBody | null;
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }

  const data: Record<string, unknown> = {};
  if (typeof body.goalCents === 'number' && body.goalCents >= 0) data.goalCents = Math.trunc(body.goalCents);
  if (typeof body.receivedCents === 'number' && body.receivedCents >= 0) {
    data.receivedCents = Math.trunc(body.receivedCents);
    // Attribute the update. The admin panel renders "· by <email>", so leaving
    // this null made the UI promise an attribution that never arrived.
    data.receivedUpdatedAt = new Date();
    data.receivedUpdatedBy = auth.email;
  }
  if (typeof body.pledgedBaselineCents === 'number' && body.pledgedBaselineCents >= 0) {
    data.pledgedBaselineCents = Math.trunc(body.pledgedBaselineCents);
  }
  if (typeof body.pledgeHeading === 'string') data.pledgeHeading = body.pledgeHeading.trim().slice(0, 200);
  if (typeof body.pledgeBody === 'string') data.pledgeBody = body.pledgeBody.trim().slice(0, 800);
  if (typeof body.pledgeHeroImageUrl === 'string') {
    const url = body.pledgeHeroImageUrl.trim();
    if (url && /^https?:\/\//i.test(url)) data.pledgeHeroImageUrl = url.slice(0, 500);
  }

  try {
    const settings = await prisma.campaignSettings.upsert({
      where: { id: 'default' },
      create: { id: 'default', ...data },
      update: data,
    });
    return NextResponse.json({ ok: true, settings });
  } catch (err) {
    console.error('[admin/campaign PUT] error:', err);
    return NextResponse.json({ error: 'Save failed.' }, { status: 500 });
  }
}
