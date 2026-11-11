import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';
import { prisma } from '../../../lib/prisma';

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 60;
const rateMap = new Map<string, { first: number; count: number }>();

const FIELD_LABELS: Record<string, string> = {
  childAgeGroup: "Child's Age Group",
  attendanceFrequency: 'How often does your child attend?',
  enjoyAttending: 'My child enjoys attending Kids Church (1-5)',
  talksAboutLearning: 'My child talks about what they learned at home (1-5)',
  spiritualGrowth: 'I can see spiritual growth in my child (1-5)',
  feelsSafe: 'My child feels safe and cared for (1-5)',
  teamCommunication: 'Kids Church team communicates clearly (1-5)',
  doingWell: 'What we do particularly well',
  areasToImprove: 'Areas to improve on',
  overallRating: 'Overall Rating (1-5)',
};

function getIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp;
  return 'unknown';
}

function normalizeText(value: unknown) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ');
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatFieldValue(key: string, value: unknown): string {
  if (value === null || value === undefined || value === '') return '<em>(no answer)</em>';

  if (Array.isArray(value)) {
    if (value.length === 0) return '<em>(none selected)</em>';
    return value.map((v) => escapeHtml(String(v))).join(', ');
  }

  const str = String(value);

  // Rating values get star display
  const ratingKeys = ['enjoyAttending', 'talksAboutLearning', 'spiritualGrowth', 'feelsSafe', 'teamCommunication', 'overallRating'];
  if (ratingKeys.includes(key) && /^\d+$/.test(str)) {
    const rating = parseInt(str, 10);
    const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
    return `${stars} (${rating}/5)`;
  }

  return escapeHtml(normalizeText(str));
}

function buildHtml(body: Record<string, unknown>, ip: string, ua: string, timestamp: string): string {
  const rows = Object.entries(FIELD_LABELS)
    .filter(([key]) => key in body)
    .map(([key, label]) => {
      const value = (body as Record<string, unknown>)[key];
      return `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #2a2a2a;color:#a0a0a0;font-size:13px;font-weight:600;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #2a2a2a;color:#e0e0e0;font-size:14px;line-height:1.5;">${formatFieldValue(key, value)}</td>
        </tr>`;
    })
    .join('');

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#1a1a2e;border-radius:12px 12px 0 0;padding:24px 28px;">
        <h1 style="margin:0;color:#ffe600;font-size:22px;">Kids Church Parent Feedback</h1>
        <p style="margin:8px 0 0;color:#888;font-size:13px;">New submission received</p>
      </div>
      <div style="background:#12121a;padding:0;">
        <table style="width:100%;border-collapse:collapse;">
          ${rows}
        </table>
      </div>
      <div style="background:#0d0d14;border-radius:0 0 12px 12px;padding:16px 28px;font-size:11px;color:#555;">
        <p style="margin:0 0 4px;">Submitted: ${escapeHtml(timestamp)}</p>
        <p style="margin:0;">IP: ${escapeHtml(ip)} &middot; UA: ${escapeHtml(ua.substring(0, 80))}</p>
      </div>
    </div>`;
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

    // Save to DB (non-blocking)
    let surveyId: string | null = null;
    try {
      const survey = await prisma.kidsChurchSurvey.create({
        data: {
          childAgeGroup: body.childAgeGroup ?? null,
          attendanceFrequency: body.attendanceFrequency ?? null,
          enjoyAttending: body.enjoyAttending ?? null,
          talksAboutLearning: body.talksAboutLearning ?? null,
          spiritualGrowth: body.spiritualGrowth ?? null,
          feelsSafe: body.feelsSafe ?? null,
          teamCommunication: body.teamCommunication ?? null,
          doingWell: body.doingWell ?? null,
          areasToImprove: body.areasToImprove ?? null,
          futureTopics: body.futureTopics ?? null,
          parentSupport: body.parentSupport ?? null,
          wantsResources: body.wantsResources ?? null,
          resourceTypes: Array.isArray(body.resourceTypes) ? body.resourceTypes : [],
          additionalComments: body.additionalComments ?? null,
          interestedInServing: body.interestedInServing ?? null,
          overallRating: body.overallRating ?? null,
        },
      });
      surveyId = survey.id;
    } catch (dbErr) {
      console.warn('Prisma save failed, continuing without DB save:', String(dbErr));
    }

    // Send email
    const recipient = process.env.KIDS_CHURCH_SURVEY_RECIPIENT?.trim()
      || process.env.SERIES_SURVEY_RECIPIENT?.trim()
      || process.env.YOUR_EMAIL?.trim()
      || process.env.EMAIL_RECIPIENT?.trim();

    if (!recipient) {
      console.error('No recipient configured for Kids Church survey');
      return NextResponse.json({ success: false, error: 'No recipient configured' }, { status: 500 });
    }

    const timestamp = new Date().toISOString();
    const ua = req.headers.get('user-agent') || '';
    const subject = `Kids Church Survey${surveyId ? ` — ${surveyId}` : ''}`;
    const html = buildHtml(body, ip, ua, timestamp);
    const text = Object.entries(body)
      .filter(([, v]) => v !== null && v !== undefined && v !== '')
      .map(([k, v]) => `${FIELD_LABELS[k] || k}: ${Array.isArray(v) ? (v as string[]).join(', ') : v}`)
      .join('\n');

    let emailResult: Awaited<ReturnType<typeof sendEmail>> | undefined;
    try {
      emailResult = await sendEmail({ to: recipient, subject, html, text });

      // CC developer
      // CC: dedicated survey CC first, then dev notify email as fallback
      const ccEmail = process.env.KIDS_CHURCH_SURVEY_CC?.trim()
        || process.env.DEV_NOTIFY_EMAIL?.trim();
      if (ccEmail && ccEmail.toLowerCase() !== recipient.toLowerCase()) {
        await sendEmail({
          to: ccEmail,
          subject: `[CC] ${subject}`,
          html,
          text,
        }).catch((ccErr) => console.warn('Kids Church survey CC failed (non-fatal):', ccErr));
      }
    } catch (emailErr) {
      console.error('Kids Church survey email failed:', emailErr);
      return NextResponse.json({ success: false, error: 'Failed to send survey' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      id: surveyId,
      // `previewUrl` only exists on the SMTP branch, so narrow before reading it.
      emailPreview:
        emailResult && 'previewUrl' in emailResult ? emailResult.previewUrl ?? null : null,
    });
  } catch (err) {
    console.error('kids-church-survey route error:', err);
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
