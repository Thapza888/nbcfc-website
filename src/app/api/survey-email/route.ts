import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';

const RATE_LIMIT_WINDOW_MS = 30 * 60 * 1000; // 30 minutes
const RATE_LIMIT_MAX = 40;
const rateMap = new Map<string, { first: number; count: number }>();

const FIELD_LABELS: Record<string, string> = {
    years: 'How long have you been part of our church?',
    attendedMarch: 'Attended one of our services in March?',
    enjoyedSeries: 'Did you enjoy the recent sermon series, Who Is This Man?',
    helpful: 'How helpful was the series for real-life relationships?',
    enjoyMost: 'What did you enjoy most about the series?',
    clear: 'Was teaching clear and practical?',
    improve: 'What can we improve for future series?',
    preferSeries: 'Do you enjoy sermon series on Sundays?',
    topics: 'What future topics/series would you like?',
    recommend: 'Would you recommend this series?',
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

function formatHtml(data: Record<string, string>, ip: string, ua: string) {
    const rows = Object.entries(FIELD_LABELS)
        .filter(([key]) => data[key])
        .map(([key, label]) => {
            const value = escapeHtml(data[key]);
            return `<tr><td style="padding:8px;border:1px solid #ddd;"><strong>${escapeHtml(label)}</strong></td><td style="padding:8px;border:1px solid #ddd;">${value}</td></tr>`;
        })
        .join('');

    return `
      <h2>Series Discussions Survey Submission</h2>
      <p><strong>Submitted:</strong> ${new Date().toISOString()}</p>
      <p><strong>IP:</strong> ${escapeHtml(ip)}</p>
      <p><strong>User-Agent:</strong> ${escapeHtml(ua || 'unknown')}</p>
      <table style="border-collapse:collapse;width:100%;max-width:900px;">
        <tbody>${rows}</tbody>
      </table>
    `;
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
            return NextResponse.json({ success: false, error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
        }

        const payload = (await req.json().catch(() => null)) as Record<string, unknown> | null;
        if (!payload || typeof payload !== 'object') {
            return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
        }

        // Bot trap. Return success to avoid disclosing bot detection behavior.
        if (normalizeText(payload.website)) {
            return NextResponse.json({ success: true, ignored: true });
        }

        const attendedMarch = normalizeText(payload.attendedMarch);
        const years = normalizeText(payload.years);

        if (!attendedMarch || !years) {
            return NextResponse.json({ success: false, error: 'Please complete required survey fields.' }, { status: 400 });
        }

        const normalizedData: Record<string, string> = {};
        for (const key of Object.keys(FIELD_LABELS)) {
            const value = normalizeText(payload[key]);
            if (value) {
                normalizedData[key] = value;
            }
        }

        const recipient = process.env.SERIES_SURVEY_RECIPIENT || 'admin@nbcfc.org.za';
        const ua = req.headers.get('user-agent') || '';

        const html = formatHtml(normalizedData, ip, ua);
        const text = JSON.stringify({
            submittedAt: new Date().toISOString(),
            ip,
            userAgent: ua,
            answers: normalizedData,
        }, null, 2);

        await sendEmail({
            to: recipient,
            subject: 'New Series Survey Submission',
            html,
            text,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Survey email error:', error);
        return NextResponse.json({ success: false, error: 'Failed to send survey response.' }, { status: 500 });
    }
}
