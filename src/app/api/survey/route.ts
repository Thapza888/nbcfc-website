import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { sendEmail } from '../../../lib/sendEmail';

// Simple in-memory rate limiter (per-IP). Works for low traffic and single-instance deployments.
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX = 60; // max submissions per IP per window
const rateMap = new Map<string, { first: number; count: number }>();

function getIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp;
  return 'unknown';
}

export async function POST(req: Request) {
  try {
    const ip = getIp(req);
    const now = Date.now();

    const entry = rateMap.get(ip) || { first: now, count: 0 };
    if (now - entry.first > RATE_LIMIT_WINDOW_MS) {
      entry.first = now;
      entry.count = 0;
    }
    entry.count += 1;
    rateMap.set(ip, entry);

    if (entry.count > RATE_LIMIT_MAX) {
      return NextResponse.json({ success: false, error: 'Rate limit exceeded' }, { status: 429 });
    }

    const body = await req.json();
    if (!body || Object.keys(body).length === 0) {
      return NextResponse.json({ success: false, error: 'Empty submission' }, { status: 400 });
    }

    // Basic server-side validation: ensure at least one answer field exists
    const answers = body as Record<string, unknown>;
    const hasAnswer = ['duration', 'attended', 'enjoyed'].some((k) => answers[k]);
    if (!hasAnswer) {
      return NextResponse.json({ success: false, error: 'No survey answers provided' }, { status: 400 });
    }

    // Prepare DB object (optional - may fail if DB not configured)
    const data = {
      duration: body.duration ?? null,
      attended: body.attended ?? null,
      enjoyed: body.enjoyed ?? null,
    };

    let surveyId: string | null = null;
    try {
      const survey = await prisma.survey.create({ data });
      surveyId = survey.id;
    } catch (dbErr) {
      // If DB is unavailable, log and continue (email will still be sent)
      console.warn('Prisma save failed, continuing without DB save:', String(dbErr));
    }

    const recipient = process.env.YOUR_EMAIL || process.env.EMAIL_RECIPIENT;
    if (!recipient) {
      console.error('No recipient configured (YOUR_EMAIL or EMAIL_RECIPIENT)');
      return NextResponse.json({ success: false, error: 'No recipient configured' }, { status: 500 });
    }

    const subject = `Survey submission${surveyId ? ` — ${surveyId}` : ''}`;
    const ua = req.headers.get('user-agent') || '';
    const timestamp = new Date().toISOString();

    const html = `
      <h2>Series Discussion Survey Submission</h2>
      <p><strong>Received:</strong> ${timestamp}</p>
      <p><strong>From IP:</strong> ${ip}</p>
      <p><strong>User-Agent:</strong> ${ua}</p>
      <h3>Answers</h3>
      <pre>${JSON.stringify(body, null, 2)}</pre>
    `;

    const result = await sendEmail({
      to: recipient,
      subject,
      html,
      text: JSON.stringify(body, null, 2),
    });

    return NextResponse.json({ success: true, id: surveyId, emailPreview: result.previewUrl ?? null });
  } catch (err) {
    console.error('survey route error:', err);
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
