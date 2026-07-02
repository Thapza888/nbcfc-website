import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';

const RATE_LIMIT_WINDOW_MS = 30 * 60 * 1000;
const RATE_LIMIT_MAX = 40;
const rateMap = new Map<string, { first: number; count: number }>();

const DEFAULT_FEEDBACK_RECIPIENT = 'thapeloleotlela2@gmail.com';

function feedbackRecipient(): string {
    return process.env.WEBSITE_FEEDBACK_RECIPIENT?.trim() || DEFAULT_FEEDBACK_RECIPIENT;
}

function getIp(req: Request) {
    const forwarded = req.headers.get('x-forwarded-for');
    if (forwarded) return forwarded.split(',')[0].trim();
    return req.headers.get('x-real-ip') || 'unknown';
}

function normalizeText(value: unknown, maxLen = 2000) {
    if (typeof value !== 'string') return '';
    return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function mailErrorMessage(err: unknown): string {
    const msg = err instanceof Error ? err.message : String(err);
    return msg || 'Unable to send feedback.';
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
            return NextResponse.json(
                { success: false, error: 'Too many submissions. Please try again later.' },
                { status: 429 }
            );
        }

        const payload = (await req.json().catch(() => null)) as Record<string, unknown> | null;
        if (!payload || typeof payload !== 'object') {
            return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
        }

        if (normalizeText(payload.website, 200)) {
            return NextResponse.json({ success: true, ignored: true });
        }

        const rating = Number(payload.rating);
        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return NextResponse.json(
                { success: false, error: 'Please select a rating from 1 to 5 stars.' },
                { status: 400 }
            );
        }

        const comment = normalizeText(payload.comment, 1500);
        if (!comment || comment.length < 3) {
            return NextResponse.json(
                { success: false, error: 'Please share a short comment (at least 3 characters).' },
                { status: 400 }
            );
        }

        const name = normalizeText(payload.name, 120);
        const email = normalizeText(payload.email, 200);
        const pageUrl = normalizeText(payload.pageUrl, 500);
        const ua = req.headers.get('user-agent') || 'unknown';
        const submittedAt = new Date().toISOString();

        const html = `
      <h2>Website Feedback Submission</h2>
      <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
      <p><strong>Rating:</strong> ${rating} / 5</p>
      <p><strong>Comment:</strong></p>
      <div style="white-space:pre-wrap">${escapeHtml(comment)}</div>
      <p><strong>Name:</strong> ${escapeHtml(name || '—')}</p>
      <p><strong>Email:</strong> ${escapeHtml(email || '—')}</p>
      <p><strong>Page:</strong> ${escapeHtml(pageUrl || '—')}</p>
      <p><strong>IP:</strong> ${escapeHtml(ip)}</p>
      <p><strong>User-Agent:</strong> ${escapeHtml(ua)}</p>
    `;

        const text = JSON.stringify(
            {
                submittedAt,
                rating,
                comment,
                name: name || null,
                email: email || null,
                pageUrl: pageUrl || null,
                ip,
                userAgent: ua,
            },
            null,
            2
        );

        await sendEmail({
            to: feedbackRecipient(),
            subject: 'New Website Feedback Submission',
            html,
            text,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('website-feedback error:', error);
        return NextResponse.json(
            { success: false, error: mailErrorMessage(error) },
            { status: 500 }
        );
    }
}
