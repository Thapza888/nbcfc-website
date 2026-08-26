import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 10;
const rateMap = new Map<string, { first: number; count: number }>();

const registrationDelegate = (prisma as unknown as { prayerRegistration: any }).prayerRegistration;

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
