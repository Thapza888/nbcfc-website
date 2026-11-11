import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { sendEmail } from '../../../lib/sendEmail';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 10;
const rateMap = new Map<string, { first: number; count: number }>();

// The model exists in prisma/schema.prisma and in the generated client, so the
// `as unknown as { ...: any }` escape hatch was no longer doing anything.
const registrationDelegate = prisma.prayerRegistration;

type PrayerPayload = {
    firstName?: unknown;
    lastName?: unknown;
    email?: unknown;
    cellphone?: unknown;
    website?: unknown; // honeypot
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

function isValidEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidCellphone(phone: string) {
    // SA cellphone: +27XXXXXXXXX or 0XXXXXXXXX (9-10 digits after normalizing)
    const digits = phone.replace(/[^\d+]/g, '');
    return /^\+?\d{9,13}$/.test(digits);
}

// Zoom links — returned to the user after successful registration.
const ZOOM_LINKS = [
    {
        label: 'Morning Prayer (Mon–Fri)',
        time: '06:30 AM – 07:00 AM',
        url: 'https://us02web.zoom.us/j/7204060000?omn=87116672025',
        meetingId: '720 406 0000',
    },
    {
        label: 'Meeting chat link',
        time: 'Join the meeting chat',
        url: 'https://us02web.zoom.us/launch/jc/87116672025',
        meetingId: null,
    },
];

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function buildZoomEmailHtml(links: typeof ZOOM_LINKS, firstName: string): string {
    const cards = links
        .map((link) => {
            const meetingLine = link.meetingId ? `Meeting ID: ${link.meetingId}` : '';
            const meta = [link.time, meetingLine].filter(Boolean).join(' · ');
            return `
        <tr>
          <td style="padding:18px 22px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;">
            <p style="margin:0 0 6px;font-size:16px;font-weight:700;color:#0f172a;">${escapeHtml(link.label)}</p>
            ${meta ? `<p style="margin:0 0 10px;font-size:13px;color:#64748b;">${escapeHtml(meta)}</p>` : ''}
            <a href="${link.url}" style="display:inline-block;margin-top:6px;padding:10px 20px;background:linear-gradient(135deg,#458787,#5d9c7e);color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;border-radius:999px;">Join Zoom</a>
          </td>
        </tr>
        <tr><td style="height:12px;"></td></tr>`;
        })
        .join('');

    return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:#f3f7f7;padding:28px;">
      <div style="max-width:560px;margin:0 auto;">
        <div style="background:linear-gradient(135deg,#458787,#5d9c7e);padding:28px 24px;border-radius:16px 16px 0 0;text-align:center;">
          <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:800;">Morning Prayer — Zoom Details</h1>
          <p style="margin:8px 0 0;color:rgba(255,255,255,0.9);font-size:14px;">Week of Prayer · 14–19 September</p>
        </div>
        <div style="background:#ffffff;padding:24px;border-radius:0 0 16px 16px;">
          <p style="margin:0 0 4px;font-size:15px;color:#0f172a;">Hi ${escapeHtml(firstName)},</p>
          <p style="margin:0 0 20px;font-size:15px;color:#334155;line-height:1.6;">
            Thank you for registering for Morning Prayer. Here are your Zoom details:
          </p>
          <table style="width:100%;border-collapse:separate;border-spacing:0;">
            ${cards}
          </table>
          <p style="margin:20px 0 0;font-size:13px;color:#64748b;line-height:1.6;">
            If you have any trouble joining, please get in touch with the NBCFC team.
          </p>
        </div>
        <p style="margin:16px 0 0;font-size:11px;color:#94a3b8;text-align:center;">
          New Beginnings Christian Family Church · Boksburg, South Africa
        </p>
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
            return NextResponse.json({ success: false, error: 'Too many submissions. Please try again later.' }, { status: 429 });
        }

        const body = (await req.json().catch(() => null)) as PrayerPayload | null;
        if (!body || typeof body !== 'object') {
            return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
        }

        // Hidden field for bots. Return success to avoid giving bots feedback.
        const honeypot = normalizeText(body.website);
        if (honeypot) {
            return NextResponse.json({ success: true, ignored: true });
        }

        const firstName = normalizeText(body.firstName);
        const lastName = normalizeText(body.lastName);
        const email = normalizeText(body.email).toLowerCase();
        const cellphone = normalizeText(body.cellphone);

        if (!firstName || firstName.length > 80) {
            return NextResponse.json({ success: false, error: 'Please enter your first name.' }, { status: 400 });
        }
        if (!lastName || lastName.length > 80) {
            return NextResponse.json({ success: false, error: 'Please enter your surname.' }, { status: 400 });
        }
        if (!isValidEmail(email)) {
            return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
        }
        if (!isValidCellphone(cellphone)) {
            return NextResponse.json({ success: false, error: 'Please enter a valid cellphone number.' }, { status: 400 });
        }

        await registrationDelegate.create({
            data: {
                firstName,
                lastName,
                email,
                cellphone,
                sourceIp: ip,
                userAgent: req.headers.get('user-agent')?.slice(0, 300) || null,
            },
        });

        // Send the Zoom links to the registrant via Resend.
        try {
            await sendEmail({
                to: email,
                subject: 'Your Morning Prayer Zoom Details',
                html: buildZoomEmailHtml(ZOOM_LINKS, firstName),
                text: [
                    `Hi ${firstName},`,
                    '',
                    'Thank you for registering for Morning Prayer. Here are your Zoom details:',
                    '',
                    ...ZOOM_LINKS.map(
                        (l) => `${l.label} — ${l.time}${l.meetingId ? ` (Meeting ID: ${l.meetingId})` : ''}\nJoin: ${l.url}`
                    ),
                    '',
                    'New Beginnings Christian Family Church · Boksburg, South Africa',
                ].join('\n'),
            });
        } catch (emailErr) {
            // Non-fatal — registration is saved; still confirm success to the user.
            console.warn('[prayer-registration] email send failed (non-fatal):', emailErr);
        }

        return NextResponse.json({
            success: true,
            zoomLinks: ZOOM_LINKS,
        });
    } catch (error) {
        console.error('[prayer-registration] error:', error);
        return NextResponse.json(
            { success: false, error: 'Something went wrong. Please try again later.' },
            { status: 500 }
        );
    }
}
