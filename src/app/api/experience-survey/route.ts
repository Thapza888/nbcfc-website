import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';
import { prisma } from '../../../lib/prisma';

const RATE_LIMIT_WINDOW_MS = 30 * 60 * 1000;
const RATE_LIMIT_MAX = 40;
const rateMap = new Map<string, { first: number; count: number }>();

const DEFAULT_RECIPIENT = 'admin@nbcfc.org.za';

function surveyRecipient(): string {
    return process.env.EXPERIENCE_SURVEY_RECIPIENT?.trim() || DEFAULT_RECIPIENT;
}

function getIp(req: Request) {
    const forwarded = req.headers.get('x-forwarded-for');
    if (forwarded) return forwarded.split(',')[0].trim();
    return req.headers.get('x-real-ip') || 'unknown';
}

function normalizeText(value: unknown, maxLen = 1500) {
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

        // Honeypot — bots fill it, humans never see it.
        if (normalizeText(payload.website, 200)) {
            return NextResponse.json({ success: true, ignored: true });
        }

        const improve = normalizeText(payload.improve);
        const enjoy = normalizeText(payload.enjoy);
        const comeback = normalizeText(payload.comeback);
        const extra = normalizeText(payload.extra);

        const answered = [improve, enjoy, comeback, extra].filter((a) => a.length >= 3);
        if (answered.length === 0) {
            return NextResponse.json(
                { success: false, error: 'Please answer at least one question so we know how to serve you better.' },
                { status: 400 }
            );
        }

        const pageUrl = normalizeText(payload.pageUrl, 500);
        const ua = req.headers.get('user-agent') || 'unknown';
        const submittedAt = new Date().toISOString();

        const row = (label: string, value: string) => `
          <tr>
            <td style="padding-top:0;padding-right:0;padding-bottom:16px;padding-left:0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td bgcolor="#12233a" style="background-color:#12233a;border-left:4px solid #458787;border-radius:8px;padding-top:14px;padding-right:16px;padding-bottom:14px;padding-left:16px;">
                    <p style="margin:0 0 6px 0;font-family:'Montserrat',Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:#5d9c7e;">${label}</p>
                    <p style="margin:0;font-family:'Poppins',Arial,Helvetica,sans-serif;font-size:15px;line-height:24px;color:#f1f5f9;">${escapeHtml(value || 'No answer given')}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>`;

        const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>New First Visit Experience Survey — NBCFC</title>
</head>
<body style="margin:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0;background-color:#0b1524;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">A first-time guest shared their experience — ${escapeHtml(submittedAt)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0b1524" style="background-color:#0b1524;">
<tr>
<td align="center" style="padding-top:24px;padding-right:12px;padding-bottom:24px;padding-left:12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
<tr>
<td bgcolor="#458787" style="background-color:#458787;border-radius:12px 12px 0 0;padding-top:28px;padding-right:24px;padding-bottom:28px;padding-left:24px;text-align:center;">
<p style="margin:0 0 8px 0;font-family:'Montserrat',Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;letter-spacing:3px;color:#ffffff;">NBCFC</p>
<h1 style="margin:0;font-family:'Montserrat',Arial,Helvetica,sans-serif;font-size:24px;line-height:32px;font-weight:bold;color:#ffffff;">First Visit Experience Survey</h1>
<p style="margin:10px 0 0 0;font-family:'Poppins',Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:#e6f4f1;">A guest took time to share — every response is a chance to serve better.</p>
</td>
</tr>
<tr>
<td bgcolor="#0f1c30" style="background-color:#0f1c30;border-radius:0 0 12px 12px;padding-top:24px;padding-right:24px;padding-bottom:8px;padding-left:24px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${row('What’s one thing we could do better?', improve)}
${row('What did you enjoy most about your experience with us?', enjoy)}
${row('What would make you want to come back?', comeback)}
${row('Anything else you’d like to add?', extra)}
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding-top:8px;padding-right:0;padding-bottom:8px;padding-left:0;border-top:1px solid #1e3a4a;">
<p style="margin:0;font-family:'Poppins',Arial,Helvetica,sans-serif;font-size:12px;line-height:20px;color:#7d93a8;">Submitted ${escapeHtml(submittedAt)} &middot; Page: ${escapeHtml(pageUrl || '—')} &middot; IP: ${escapeHtml(ip)}</p>
</td>
</tr>
</table>
</td>
</tr>
<tr>
<td align="center" style="padding-top:20px;padding-right:0;padding-bottom:0;padding-left:0;">
<p style="margin:0;font-family:'Montserrat',Arial,Helvetica,sans-serif;font-size:12px;line-height:20px;color:#5d9c7e;">A life-giving church in the East Rand helping people encounter God, live in freedom, discover their purpose and make a difference.</p>
<p style="margin:6px 0 0 0;font-family:'Poppins',Arial,Helvetica,sans-serif;font-size:11px;line-height:18px;color:#4b6478;">New Beginnings Christian Family Church</p>
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>`;

        const text = JSON.stringify(
            { submittedAt, improve: improve || null, enjoy: enjoy || null, comeback: comeback || null, extra: extra || null, pageUrl: pageUrl || null, ip, userAgent: ua },
            null,
            2
        );

        // Save first: the row is the record, the email is a notification.
        // If the database is unavailable we still send the email, and if the
        // email fails after a save the response is not lost — only both
        // failing is an error.
        let saved = false;
        try {
            await prisma.experienceSurvey.create({
                data: {
                    improve: improve || null,
                    enjoy: enjoy || null,
                    comeback: comeback || null,
                    extra: extra || null,
                    pageUrl: pageUrl || null,
                    sourceIp: ip,
                    userAgent: ua.slice(0, 300),
                },
            });
            saved = true;
        } catch (dbErr) {
            console.error('experience-survey save failed:', dbErr);
        }

        try {
            await sendEmail({
                to: surveyRecipient(),
                subject: 'New First Visit Experience Survey',
                html,
                text,
            });
        } catch (mailErr) {
            console.error('experience-survey email failed:', mailErr);
            if (!saved) throw mailErr;
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('experience-survey error:', error);
        const msg = error instanceof Error ? error.message : String(error);
        return NextResponse.json(
            { success: false, error: msg || 'Unable to submit survey.' },
            { status: 500 }
        );
    }
}
