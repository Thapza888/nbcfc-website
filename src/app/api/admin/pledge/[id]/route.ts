// /api/admin/pledge/[id] — patch fields or soft-delete.

import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { requireAdmin } from '../../_guard';
import { isProjectId } from '../../../../../lib/pledge/campaign';

export const dynamic = 'force-dynamic';

type PatchBody = {
  totalCents?: number;
  monthlyCents?: number;
  firstName?: string;
  surname?: string;
  email?: string;
  note?: string;
  /** A project id, or null to clear it. Anything else is rejected, never stored. */
  project?: string | null;
};

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await ctx.params;

  const body = (await req.json().catch(() => null)) as PatchBody | null;
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
  const data: Record<string, unknown> = {};
  if (typeof body.totalCents === 'number' && body.totalCents >= 0) data.totalCents = Math.trunc(body.totalCents);
  if (typeof body.monthlyCents === 'number' && body.monthlyCents >= 0) data.monthlyCents = Math.trunc(body.monthlyCents);
  if (typeof body.firstName === 'string') data.firstName = body.firstName.trim().slice(0, 80);
  if (typeof body.surname === 'string') data.surname = body.surname.trim().slice(0, 80);
  if (typeof body.email === 'string') {
    const e = body.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > 254) {
      return NextResponse.json({ error: 'Invalid email.' }, { status: 400 });
    }
    data.email = e;
    data.normalizedEmail = e;
  }
  // The office moves a pledge between projects, or clears the allocation when
  // someone pledged before deciding. An unrecognised id is a client bug or a
  // probe, and is refused rather than written.
  if (body.project === null || body.project === '') {
    data.project = null;
  } else if (typeof body.project === 'string') {
    if (!isProjectId(body.project)) {
      return NextResponse.json({ error: 'Unknown project.' }, { status: 400 });
    }
    data.project = body.project;
  }

  try {
    const updated = await prisma.pledge.update({ where: { id }, data });
    return NextResponse.json({ ok: true, pledge: updated });
  } catch (err) {
    console.error('[admin/pledge PATCH] error:', err);
    return NextResponse.json({ error: 'Update failed.' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await ctx.params;

  try {
    // Soft delete — preserved in DB so finance can re-add if accidentally
    // removed, and so the totals stay auditable.
    await prisma.pledge.update({ where: { id }, data: { deletedAt: new Date() } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[admin/pledge DELETE] error:', err);
    return NextResponse.json({ error: 'Delete failed.' }, { status: 500 });
  }
}
