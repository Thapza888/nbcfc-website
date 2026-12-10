// CSV download for the Kids Church Parent Feedback Survey responses.
//
// Same session as /admin/surveys/kids-church. A UTF-8 BOM is written so Excel
// opens the apostrophes correctly on Windows.
//
// Scale answers (the four statements and the overall rating) are written as the
// plain number, not "4 / 5", so a spreadsheet can average the column.
// The column headings are the questions as the form asks them.

import { NextResponse } from 'next/server';
import { requireAdmin } from '../_guard';
import { prisma } from '../../../../lib/prisma';

export const dynamic = 'force-dynamic';

function cell(value: string | number | null | Date) {
  if (value === null || value === undefined) return '""';
  const text = value instanceof Date ? value.toISOString() : String(value);
  return `"${text.replace(/\r?\n/g, ' ').replace(/"/g, '""')}"`;
}

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const responses = await prisma.kidsChurchSurvey.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const header = [
    'Received (SAST)',
    "Child's Age Group",
    'How often does your child attend Kids Church?',
    'My child enjoys attending Kids Church.',
    'My child talks about what they learned in Kids Church at home.',
    'I can see spiritual growth in my child through their involvement in Kids Church.',
    'My child feels safe and cared for in Kids Church.',
    'Our Kids Church team communicates clearly and effectively with parents.',
    'What area of Kids Church do you think we do particularly well?',
    'Which areas would you like us to improve on?',
    'Overall Rating of Our Kids Church Ministry',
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
        response.childAgeGroup,
        response.attendanceFrequency,
        response.enjoyAttending,
        response.talksAboutLearning,
        response.spiritualGrowth,
        response.feelsSafe,
        response.teamCommunication,
        response.doingWell,
        response.areasToImprove,
        response.overallRating,
      ]
        .map((value) => cell(value))
        .join(',')
    );
  }

  const csv = `\uFEFF${lines.join('\r\n')}`;
  const name = `kids-church-survey-${new Date().toISOString().slice(0, 10)}.csv`;

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${name}"`,
      'Cache-Control': 'no-store',
    },
  });
}
