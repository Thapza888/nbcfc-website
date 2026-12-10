// CSV download for the First Visit Survey responses.
//
// Same session as /admin/surveys. A UTF-8 BOM is written so Excel opens the
// apostrophes and dashes correctly on Windows.

import { NextResponse } from 'next/server';
import { readAdminSession } from '../../../../lib/pledge/session';
import { prisma } from '../../../../lib/prisma';

export const dynamic = 'force-dynamic';

function cell(value: string | null | Date) {
  const text = value instanceof Date ? value.toISOString() : value ?? '';
  return `"${text.replace(/\r?\n/g, ' ').replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await readAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  const responses = await prisma.experienceSurvey.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const header = [
    'Received (SAST)',
    'What’s one thing we could do better?',
    'What did you enjoy most about your experience with us?',
    'What would make you want to come back?',
    'Anything else you’d like to add?',
    'Page',
  ];

  const lines = [header.map((h) => cell(h)).join(',')];

  for (const response of responses) {
    const received = new Date(response.createdAt).toLocaleString('en-ZA', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Africa/Johannesburg',
    });
    lines.push(
      [
        received,
        response.improve,
        response.enjoy,
        response.comeback,
        response.extra,
        response.pageUrl,
      ]
        .map((value) => cell(value))
        .join(',')
    );
  }

  const csv = `\uFEFF${lines.join('\r\n')}`;
  const name = `first-visit-survey-${new Date().toISOString().slice(0, 10)}.csv`;

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${name}"`,
      'Cache-Control': 'no-store',
    },
  });
}
