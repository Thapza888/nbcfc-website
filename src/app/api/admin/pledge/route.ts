// GET /api/admin/pledge — list pledges for the admin ledger.
// ?format=csv streams a CSV.

import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { requireAdmin } from '../_guard';
import { projectById } from '../../../../lib/pledge/campaign';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const url = new URL(req.url);
  const format = (url.searchParams.get('format') || 'json').toLowerCase();
  const filter = (url.searchParams.get('filter') || 'all').toLowerCase();
  const search = url.searchParams.get('q')?.trim() || '';

  const where: Record<string, unknown> = {};
  if (filter === 'active') where.deletedAt = null;
  if (filter === 'deleted') where.deletedAt = { not: null };
  if (search) {
    Object.assign(where, {
      OR: [
        { firstName: { contains: search, mode: 'insensitive' } },
        { surname: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ],
    });
  }

  const rows = await prisma.pledge.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    take: 200,
  });

  if (format === 'csv') {
    // The project is written as the name the congregation sees, not the stored
    // id: this file is read by the finance office, and `church-renovation` is
    // not a thing anyone says out loud. A pledge made before the column
    // existed carries no project and exports as an empty cell.
    const header = ['id', 'createdAt', 'firstName', 'surname', 'email', 'project', 'monthlyCents', 'totalCents', 'deletedAt'];
    const escape = (v: unknown) => {
      const s = v === null || v === undefined ? '' : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [header.join(',')];
    for (const r of rows) {
      lines.push([
        escape(r.id),
        escape(r.createdAt.toISOString()),
        escape(r.firstName),
        escape(r.surname),
        escape(r.email),
        escape(r.project ? projectById(r.project)?.name ?? r.project : ''),
        escape(r.monthlyCents),
        escape(r.totalCents),
        escape(r.deletedAt?.toISOString() ?? ''),
      ].join(','));
    }
    return new NextResponse(lines.join('\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="nbcfc-pledges-${new Date().toISOString().slice(0,10)}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  }

  return NextResponse.json({ rows });
}
