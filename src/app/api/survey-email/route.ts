import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';
import { isBeyondSurveyOpen } from '../../../lib/beyondSurveySchedule';
import { prisma } from '../../../lib/prisma';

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

// Shared: send to admin + CC dev, both independently
async function deliverEmail(opts: { subject: string; html: string; text: string; ccSubject?: string }) {
    const adminRecipient = process.env.SERIES_SURVEY_RECIPIENT?.trim() || 'admin@nbcfc.org.za';
    const devEmail = process.env.DEV_NOTIFY_EMAIL?.trim();

    let emailSent = false;
    let emailError: string | null = null;

    // Primary → admin
    try {
        await sendEmail({ to: adminRecipient, subject: opts.subject, html: opts.html, text: opts.text });
        emailSent = true;
        console.log(`survey-email: sent to ${adminRecipient}`);
    } catch (err) {
        emailError = String(err);
        console.error(`survey-email: admin delivery to ${adminRecipient} failed:`, err);
    }

    // CC → developer (non-fatal, always independent)
    if (devEmail && devEmail.toLowerCase() !== adminRecipient.toLowerCase()) {
        try {
            await sendEmail({
                to: devEmail,
                subject: opts.ccSubject || `[CC] ${opts.subject}`,
                html: opts.html,
                text: opts.text,
            });
            console.log(`survey-email: CC sent to ${devEmail}`);
        } catch (ccErr) {
            console.warn('survey-email: CC failed (non-fatal):', ccErr);
        }
    }

    return { emailSent, emailError };
}

function buildWaitlistHtml(
    firstName: string, surname: string, email: string, phone: string,
    submittedAt: string, ip: string, ua: string, dbId: string
) {
    return `<!DOCTYPE html>
<html><head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;background:#f4f4f4;margin:0;padding:20px;">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);">
    <div style="background:#458787;padding:24px 28px;">
      <h2 style="margin:0;color:#fff;font-size:20px;">💜 Heartbeat Women's Conference</h2>
      <p style="margin:6px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">New Waiting List Registration</p>
    </div>
    <div style="padding:28px;">
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:10px 12px;border:1px solid #e0e0e0;background:#f9f9f9;width:40%;"><strong>First Name</strong></td><td style="padding:10px 12px;border:1px solid #e0e0e0;">${escapeHtml(firstName)}</td></tr>
        <tr><td style="padding:10px 12px;border:1px solid #e0e0e0;background:#f9f9f9;"><strong>Surname</strong></td><td style="padding:10px 12px;border:1px solid #e0e0e0;">${escapeHtml(surname)}</td></tr>
        <tr><td style="padding:10px 12px;border:1px solid #e0e0e0;background:#f9f9f9;"><strong>Email</strong></td><td style="padding:10px 12px;border:1px solid #e0e0e0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding:10px 12px;border:1px solid #e0e0e0;background:#f9f9f9;"><strong>Cellphone</strong></td><td style="padding:10px 12px;border:1px solid #e0e0e0;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding:10px 12px;border:1px solid #e0e0e0;background:#f9f9f9;"><strong>Submitted</strong></td><td style="padding:10px 12px;border:1px solid #e0e0e0;">${escapeHtml(submittedAt)}</td></tr>
      </table>
      <p style="margin-top:20px;font-size:12px;color:#888;">DB Record ID: ${escapeHtml(dbId)} &nbsp;|&nbsp; IP: ${escapeHtml(ip)}</p>
    </div>
    <div style="background:#f4f4f4;padding:14px 28px;font-size:12px;color:#999;">NBCFC Website &mdash; nbcfc.co.za</div>
  </div>
</body></html>`;
}

function buildBeyondSurveyHtml(data: Record<string, string>, ip: string, ua: string, submittedAt: string, dbId: string) {
    const rows = Object.entries(BEYOND_FIELD_LABELS)
        .filter(([key]) => data[key])
        .map(([key, label]) => {
            const value = escapeHtml(data[key]);
            return `<tr>
              <td style="padding:10px 12px;border:1px solid #e0e0e0;background:#f9f9f9;width:40%;"><strong>${escapeHtml(label)}</strong></td>
              <td style="padding:10px 12px;border:1px solid #e0e0e0;">${value}</td>
            </tr>`;
        })
        .join('');

    return `<!DOCTYPE html>
<html><head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;background:#f4f4f4;margin:0;padding:20px;">
  <div style="max-width:660px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);">
    <div style="background:#458787;padding:24px 28px;">
      <h2 style="margin:0;color:#fff;font-size:20px;">📋 Beyond Conference Survey</h2>
      <p style="margin:6px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">New Feedback Submission</p>
    </div>
    <div style="padding:28px;">
      <table style="width:100%;border-collapse:collapse;">
        ${rows}
      </table>
      <p style="margin-top:20px;font-size:12px;color:#888;">
        Submitted: ${escapeHtml(submittedAt)} &nbsp;|&nbsp;
        DB ID: ${escapeHtml(dbId)} &nbsp;|&nbsp;
        IP: ${escapeHtml(ip)}
      </p>
    </div>
    <div style="background:#f4f4f4;padding:14px 28px;font-size:12px;color:#999;">NBCFC Website &mdash; nbcfc.co.za</div>
  </div>
</body></html>`;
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
                const cookieStore = await cookies();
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
        if (now - entry.first > RATE_LIMIT_WINDOW_MS) { entry.first = now; entry.count = 0; }
        entry.count += 1;
        rateMap.set(ip, entry);

        if (entry.count > RATE_LIMIT_MAX) {
            return NextResponse.json({ success: false, error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
        }

        if (normalizeText(payload.website)) {
            return NextResponse.json({ success: true, ignored: true });
        }

        const ua = req.headers.get('user-agent') || '';
        const submittedAt = new Date().toLocaleString('en-ZA', { timeZone: 'Africa/Johannesburg' });

        // ─── Heartbeat Waiting List ───────────────────────────────────────────────
        if (surveyType === 'heartbeat-waiting-list') {
            const firstName = normalizeText(payload.firstName);
            const surname   = normalizeText(payload.surname);
            const email     = normalizeText(payload.email);
            const phone     = normalizeText(payload.phone);

            if (!firstName || !surname || !email || !phone) {
                return NextResponse.json({ success: false, error: 'Please complete all waiting list fields.' }, { status: 400 });
            }

            // 1. Save to DB first
            let dbRecord: { id: string } | null = null;
            try {
                dbRecord = await prisma.heartbeatWaitlist.create({
                    data: { firstName, surname, email, phone, sourceIp: ip, userAgent: ua },
                    select: { id: true },
                });
            } catch (err) {
                console.error('heartbeat-waitlist: DB save failed:', err);
            }

            const dbId = dbRecord?.id ?? 'db-unavailable';
            const html = buildWaitlistHtml(firstName, surname, email, phone, submittedAt, ip, ua, dbId);
            const text = `Heartbeat Waiting List\nName: ${firstName} ${surname}\nEmail: ${email}\nPhone: ${phone}\nSubmitted: ${submittedAt}\nDB ID: ${dbId}`;

            // 2. Send to admin + CC dev
            const { emailSent, emailError } = await deliverEmail({
                subject: 'Heartbeat Waiting List Submission',
                ccSubject: `[CC] Heartbeat Waiting List — ${firstName} ${surname}`,
                html,
                text,
            });

            // 3. Update DB with outcome
            if (dbRecord) {
                await prisma.heartbeatWaitlist.update({
                    where: { id: dbRecord.id },
                    data: { emailSent, emailError: emailError ?? undefined },
                }).catch(() => null);
            }

            if (dbRecord || emailSent) return NextResponse.json({ success: true });

            return NextResponse.json(
                { success: false, error: 'Unable to process your request. Please email admin@nbcfc.org.za directly.' },
                { status: 502 },
            );
        }

        // ─── Beyond Conference Survey ─────────────────────────────────────────────
        const attendedConference = normalizeText(payload.attendedConference);
        if (!attendedConference) {
            return NextResponse.json({ success: false, error: 'Please complete required survey fields.' }, { status: 400 });
        }

        const normalizedData: Record<string, string> = { attendedConference };

        if (attendedConference === 'Yes') {
            const requiredFields = [
                'sessionsAttended', 'overallRating', 'inviteLikelihood', 'mostImpactedSession',
                'ratingWorship', 'ratingAtmosphere', 'ratingFriendliness',
                'ratingCleanliness', 'ratingAudioVisual', 'infoCommunicated',
                'improvements', 'speakersTopics',
            ];
            for (const key of requiredFields) {
                const value = normalizeText(payload[key]);
                if (!value) {
                    return NextResponse.json({ success: false, error: 'Please complete all required survey fields.' }, { status: 400 });
                }
                normalizedData[key] = value;
            }
        }

        // 1. Save to DB first
        let beyondDbRecord: { id: string } | null = null;
        try {
            beyondDbRecord = await prisma.beyondSurvey.create({
                data: {
                    attendedConference: normalizedData.attendedConference,
                    sessionsAttended:   normalizedData.sessionsAttended   ?? null,
                    overallRating:      normalizedData.overallRating      ?? null,
                    inviteLikelihood:   normalizedData.inviteLikelihood   ?? null,
                    mostImpactedSession:normalizedData.mostImpactedSession?? null,
                    ratingWorship:      normalizedData.ratingWorship      ?? null,
                    ratingAtmosphere:   normalizedData.ratingAtmosphere   ?? null,
                    ratingFriendliness: normalizedData.ratingFriendliness ?? null,
                    ratingCleanliness:  normalizedData.ratingCleanliness  ?? null,
                    ratingAudioVisual:  normalizedData.ratingAudioVisual  ?? null,
                    infoCommunicated:   normalizedData.infoCommunicated   ?? null,
                    improvements:       normalizedData.improvements       ?? null,
                    speakersTopics:     normalizedData.speakersTopics     ?? null,
                    sourceIp: ip,
                    userAgent: ua,
                },
                select: { id: true },
            });
        } catch (err) {
            console.error('beyond-survey: DB save failed:', err);
        }

        const beyondDbId = beyondDbRecord?.id ?? 'db-unavailable';
        const surveyHtml = buildBeyondSurveyHtml(normalizedData, ip, ua, submittedAt, beyondDbId);
        const surveyText = JSON.stringify(
            { submittedAt, ip, userAgent: ua, dbId: beyondDbId, answers: normalizedData },
            null, 2
        );

        // 2. Send to admin + CC dev
        const { emailSent: beyondEmailSent, emailError: beyondEmailError } = await deliverEmail({
            subject: 'New Beyond Conference Survey Submission',
            ccSubject: `[CC] Beyond Survey — ${attendedConference === 'Yes' ? 'Attended' : 'Did not attend'}`,
            html: surveyHtml,
            text: surveyText,
        });

        // 3. Update DB with outcome
        if (beyondDbRecord) {
            await prisma.beyondSurvey.update({
                where: { id: beyondDbRecord.id },
                data: { emailSent: beyondEmailSent, emailError: beyondEmailError ?? undefined },
            }).catch(() => null);
        }

        if (beyondDbRecord || beyondEmailSent) return NextResponse.json({ success: true });

        return NextResponse.json(
            { success: false, error: 'Unable to process your survey. Please email admin@nbcfc.org.za directly.' },
            { status: 502 },
        );

    } catch (error) {
        console.error('Survey email error:', error);
        const message = error instanceof Error && error.message ? error.message : 'Failed to send survey response.';
        return NextResponse.json({ success: false, error: message }, { status: 502 });
    }
}
