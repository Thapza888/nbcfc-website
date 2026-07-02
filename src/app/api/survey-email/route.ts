import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';
import { isBeyondSurveyOpen } from '../../../lib/beyondSurveySchedule';

const RATE_LIMIT_WINDOW_MS = 30 * 60 * 1000;
const RATE_LIMIT_MAX = 40;
const rateMap = new Map<string, { first: number; count: number }>();

const BEYOND_FIELD_LABELS: Record<string, string> = {
    attendedConference: 'Did you attend Beyond Conference?',
    sessionsAttended: 'Sessions attended',
    overallRating: 'Overall conference rating (1–5)',
    inviteLikelihood: 'Likelihood to invite someone next year (1–10)',
    mostImpactedSession: 'Session that impacted you most',
    ratingWorship: 'Worship Experience',
    ratingAtmosphere: 'Conference Atmosphere',
    ratingFriendliness: 'Friendliness of the Team',
    ratingCleanliness: 'Cleanliness of Facilities',
    ratingAudioVisual: 'Audio & Visual Experience',
    infoCommunicated: 'Information communicated clearly?',
    improvements: 'Improvements for next year',
    speakersTopics: 'Speakers or topics for next year',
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

async function sendSurveyNotification(opts: { subject: string; html: string; text: string }, allowDevFallback = true) {
    const recipient = process.env.SERIES_SURVEY_RECIPIENT?.trim() || 'admin@nbcfc.org.za';

    try {
        await sendEmail({ ...opts, to: recipient });
        return { recipient };
    } catch (primaryErr) {
        if (!allowDevFallback) {
            throw primaryErr;
        }

        const fallback = process.env.EMAIL_RECIPIENT?.trim();
        const isDev = process.env.NODE_ENV === 'development';
        if (isDev && fallback && fallback.toLowerCase() !== recipient.toLowerCase()) {
            console.warn(
                `survey-email: delivery to ${recipient} failed; retrying to EMAIL_RECIPIENT (${fallback}) for local dev.`,
                primaryErr,
            );
            await sendEmail({ ...opts, to: fallback });
            return { recipient: fallback, devFallback: true };
        }

        throw primaryErr;
    }
}

function formatHtml(data: Record<string, string>, ip: string, ua: string) {
    const rows = Object.entries(BEYOND_FIELD_LABELS)
        .filter(([key]) => data[key])
        .map(([key, label]) => {
            const value = escapeHtml(data[key]);
            return `<tr><td style="padding:8px;border:1px solid #ddd;"><strong>${escapeHtml(label)}</strong></td><td style="padding:8px;border:1px solid #ddd;">${value}</td></tr>`;
        })
        .join('');

    return `
      <h2>Beyond Conference Feedback Survey</h2>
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

        const payload = (await req.json().catch(() => null)) as Record<string, unknown> | null;
        if (!payload || typeof payload !== 'object') {
            return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
        }

        const surveyType = String(payload.surveyType || '');
        if (surveyType !== 'heartbeat-waiting-list') {
            if (!isBeyondSurveyOpen()) {
                const cookieStore = cookies();
                const previewCookie = cookieStore.get('beyond-survey-preview')?.value;
                if (previewCookie !== '1') {
                    return NextResponse.json(
                        { success: false, error: 'The Beyond Conference survey is not open yet.' },
                        { status: 403 },
                    );
                }
            }
        }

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

        if (normalizeText(payload.website)) {
            return NextResponse.json({ success: true, ignored: true });
        }
        const recipient = process.env.SERIES_SURVEY_RECIPIENT || 'admin@nbcfc.org.za';
        const ua = req.headers.get('user-agent') || '';

        if (surveyType === 'heartbeat-waiting-list') {
            const firstName = normalizeText(payload.firstName);
            const surname = normalizeText(payload.surname);
            const email = normalizeText(payload.email);
            const phone = normalizeText(payload.phone);

            if (!firstName || !surname || !email || !phone) {
                return NextResponse.json({ success: false, error: 'Please complete all waiting list fields.' }, { status: 400 });
            }

            const html = `
      <h2>Heartbeat Waiting List Request</h2>
      <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(surname)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Cellphone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Submitted:</strong> ${new Date().toISOString()}</p>
      <p><strong>IP:</strong> ${escapeHtml(ip)}</p>
      <p><strong>User-Agent:</strong> ${escapeHtml(ua || 'unknown')}</p>
    `;

            const text = JSON.stringify({
                submittedAt: new Date().toISOString(),
                ip,
                userAgent: ua,
                firstName,
                surname,
                email,
                phone,
            }, null, 2);

            await sendSurveyNotification(
                {
                    subject: 'Heartbeat Waiting List Submission',
                    html,
                    text,
                },
                false,
            );

            return NextResponse.json({ success: true });
        }

        const attendedConference = normalizeText(payload.attendedConference);
        if (!attendedConference) {
            return NextResponse.json({ success: false, error: 'Please complete required survey fields.' }, { status: 400 });
        }

        const normalizedData: Record<string, string> = { attendedConference };

        if (attendedConference === 'Yes') {
            const requiredFields = [
                'sessionsAttended',
                'overallRating',
                'inviteLikelihood',
                'mostImpactedSession',
                'ratingWorship',
                'ratingAtmosphere',
                'ratingFriendliness',
                'ratingCleanliness',
                'ratingAudioVisual',
                'infoCommunicated',
                'improvements',
                'speakersTopics',
            ];

            for (const key of requiredFields) {
                const value = normalizeText(payload[key]);
                if (!value) {
                    return NextResponse.json({ success: false, error: 'Please complete all required survey fields.' }, { status: 400 });
                }
                normalizedData[key] = value;
            }
        }

        const html = formatHtml(normalizedData, ip, ua);
        const text = JSON.stringify({
            submittedAt: new Date().toISOString(),
            ip,
            userAgent: ua,
            answers: normalizedData,
        }, null, 2);

        await sendSurveyNotification({
            subject: 'New Beyond Conference Survey Submission',
            html,
            text,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Survey email error:', error);
        const message =
            error instanceof Error && error.message
                ? error.message
                : 'Failed to send survey response.';
        return NextResponse.json({ success: false, error: message }, { status: 502 });
    }
}
