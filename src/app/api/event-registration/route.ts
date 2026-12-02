import { NextResponse } from 'next/server';
import { events } from '../../../data/events';
import { sendEmail } from '../../../lib/sendEmail';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 8;
const rateMap = new Map<string, { first: number; count: number }>();

type RegistrationPayload = {
    eventId?: unknown;
    firstName?: unknown;
    lastName?: unknown;
    email?: unknown;
    cellphone?: unknown;
    service?: unknown;
    guests?: unknown;
    website?: unknown; // honeypot
};

type EventWithForm = {
    id: string;
    slug?: string;
    name: string;
    date: string;
    registrationForm?: {
        serviceOptions?: string[];
        maxGuests?: number;
    };
};

const eventList = events as EventWithForm[];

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
    const digits = phone.replace(/[^\d+]/g, '');
    return /^\+?\d{9,13}$/.test(digits);
}

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// The office inbox. OFFICE_EMAIL is the one the church already uses for
// contact and pledge mail; the other two are fallbacks that production
// already has set, so a missing office address cannot silently lose a
// registration.
function officeRecipient() {
    return (
        process.env.OFFICE_EMAIL?.trim() ||
        process.env.EMAIL_RECIPIENT?.trim() ||
        process.env.DEV_NOTIFY_EMAIL?.trim() ||
        ''
    );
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
                { success: false, error: 'Too many submissions. Please try again in a few minutes.' },
                { status: 429 }
            );
        }

        const body = (await req.json().catch(() => null)) as RegistrationPayload | null;
        if (!body || typeof body !== 'object') {
            return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
        }

        // Hidden field for bots. Return success so bots learn nothing.
        if (normalizeText(body.website)) {
            return NextResponse.json({ success: true, ignored: true });
        }

        const eventId = normalizeText(body.eventId);
        const event = eventList.find((e) => e.id === eventId || e.slug === eventId);

        if (!event || !event.registrationForm) {
            return NextResponse.json(
                { success: false, error: 'Registration is not open for that event.' },
                { status: 400 }
            );
        }

        const firstName = normalizeText(body.firstName);
        const lastName = normalizeText(body.lastName);
        const email = normalizeText(body.email).toLowerCase();
        const cellphone = normalizeText(body.cellphone);
        const service = normalizeText(body.service);
        const guests = Number.parseInt(normalizeText(body.guests) || '1', 10);

        if (!firstName || firstName.length > 80) {
            return NextResponse.json({ success: false, error: 'Please enter your first name.' }, { status: 400 });
        }
        if (!lastName || lastName.length > 80) {
            return NextResponse.json({ success: false, error: 'Please enter your surname.' }, { status: 400 });
        }
        if (!isValidEmail(email) || email.length > 160) {
            return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
        }
        if (!isValidCellphone(cellphone)) {
            return NextResponse.json({ success: false, error: 'Please enter a valid cellphone number.' }, { status: 400 });
        }

        // The service must be one the event actually offers — this also stops
        // a crafted request from writing arbitrary text into the office email.
        const options = Array.isArray(event.registrationForm.serviceOptions)
            ? event.registrationForm.serviceOptions
            : [];
        if (!options.includes(service)) {
            return NextResponse.json({ success: false, error: 'Please choose a service.' }, { status: 400 });
        }

        const maxGuests = Number(event.registrationForm.maxGuests) > 0
            ? Number(event.registrationForm.maxGuests)
            : 10;
        if (!Number.isInteger(guests) || guests < 1 || guests > maxGuests) {
            return NextResponse.json(
                { success: false, error: `Please choose between 1 and ${maxGuests} people.` },
                { status: 400 }
            );
        }

        const to = officeRecipient();
        if (!to) {
            console.error('[event-registration] no office recipient configured');
            return NextResponse.json(
                { success: false, error: 'Registration is temporarily unavailable. Please contact the church office.' },
                { status: 500 }
            );
        }

        const eventDate = new Date(event.date).toLocaleDateString('en-ZA', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'Africa/Johannesburg',
        });
        const submittedAt = new Date().toLocaleString('en-ZA', {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: 'Africa/Johannesburg',
        });
        const fullName = `${firstName} ${lastName}`;
        const peopleLine = guests === 1 ? 'Just me (1 person)' : `${guests} people`;

        const rows: Array<[string, string]> = [
            ['Event', event.name],
            ['Date', eventDate],
            ['Service', service],
            ['People', peopleLine],
            ['Name', fullName],
            ['Email', email],
            ['Cellphone', cellphone],
            ['Received', `${submittedAt} (SAST)`],
        ];

        const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:#f3f7f7;padding:28px;">
      <div style="max-width:560px;margin:0 auto;">
        <div style="background:#458787;padding:24px;border-radius:16px 16px 0 0;">
          <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">${escapeHtml(event.name)} registration</h1>
          <p style="margin:6px 0 0;color:rgba(255,255,255,0.9);font-size:14px;">${escapeHtml(eventDate)} · ${escapeHtml(service)}</p>
        </div>
        <div style="background:#ffffff;padding:24px;border-radius:0 0 16px 16px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;color:#0f172a;">
            ${rows
                .map(
                    ([label, value]) => `
              <tr>
                <td style="padding:8px 0;border-bottom:1px solid #e5e7eb;color:#64748b;width:110px;vertical-align:top;">${escapeHtml(label)}</td>
                <td style="padding:8px 0;border-bottom:1px solid #e5e7eb;font-weight:600;">${escapeHtml(value)}</td>
              </tr>`
                )
                .join('')}
          </table>
          <p style="margin:18px 0 0;font-size:13px;color:#64748b;line-height:1.6;">
            Reply to the person at ${escapeHtml(email)} if anything needs confirming.
          </p>
        </div>
        <p style="margin:16px 0 0;font-size:11px;color:#94a3b8;text-align:center;">
          New Beginnings Christian Family Church · Boksburg, South Africa
        </p>
      </div>
    </div>`;

        const text = [
            `${event.name} registration`,
            '',
            ...rows.map(([label, value]) => `${label}: ${value}`),
            '',
            'New Beginnings Christian Family Church · Boksburg, South Africa',
        ].join('\n');

        try {
            await sendEmail({
                to,
                subject: `${event.name} registration — ${fullName} — ${service}`,
                html,
                text,
            });
        } catch (emailErr) {
            // Nothing is stored anywhere else, so a failed send is a failed
            // registration — say so instead of showing a false confirmation.
            console.error('[event-registration] email send failed:', emailErr);
            return NextResponse.json(
                {
                    success: false,
                    error:
                        'We could not send your registration. Please try again, or contact the church office.',
                },
                { status: 502 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('[event-registration] error:', error);
        return NextResponse.json(
            { success: false, error: 'Something went wrong. Please try again later.' },
            { status: 500 }
        );
    }
}
