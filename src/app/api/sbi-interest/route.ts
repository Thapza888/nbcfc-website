import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';
import { prisma } from '../../../lib/prisma';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 10;
const rateMap = new Map<string, { first: number; count: number }>();

const sbiInterestDelegate = (prisma as unknown as { sbiInterest: any }).sbiInterest;

type SbiInterestPayload = {
    name?: unknown;
    email?: unknown;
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

        const body = (await req.json().catch(() => null)) as SbiInterestPayload | null;
        if (!body || typeof body !== 'object') {
            return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
        }

        // Hidden field for bots. Return success to avoid giving bots feedback.
        const honeypot = normalizeText(body.website);
        if (honeypot) {
            return NextResponse.json({ success: true, ignored: true });
        }

        const name = normalizeText(body.name);
        const email = normalizeText(body.email);
        if (name.length < 2 || name.length > 120) {
            return NextResponse.json({ success: false, error: 'Please enter a valid name.' }, { status: 400 });
        }

        if (!isValidEmail(email) || email.length > 254) {
            return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
        }

        const normalizedEmail = email.toLowerCase();
        const userAgent = req.headers.get('user-agent') || '';

        let alreadyRegistered = false;
        let interestId = '';

        try {
            const existing = await sbiInterestDelegate.findUnique({
                where: { normalizedEmail },
            });

            if (existing) {
                alreadyRegistered = true;
                const updated = await sbiInterestDelegate.update({
                    where: { id: existing.id },
                    data: {
                        name,
                        email,
                        sourceIp: ip,
                        userAgent,
                    },
                });
                interestId = updated.id;
            } else {
                const created = await sbiInterestDelegate.create({
                    data: {
                        name,
                        email,
                        normalizedEmail,
                        sourceIp: ip,
                        userAgent,
                    },
                });
                interestId = created.id;
            }
        } catch (dbError) {
            console.error('SBI interest DB error:', dbError);
            return NextResponse.json(
                { success: false, error: 'Could not save your interest right now. Please try again later.' },
                { status: 503 }
            );
        }

        let adminEmailSent = true;
        if (!alreadyRegistered) {
            const html = `
<h2>SBI Interest Sign-Up</h2>
<p><strong>Name:</strong> ${name}</p>
<p><strong>Email:</strong> ${email}</p>
<p><strong>IP:</strong> ${ip}</p>
<p><strong>User-Agent:</strong> ${userAgent || 'unknown'}</p>
<p><strong>Interest ID:</strong> ${interestId}</p>
<p>This contact has been saved for a future applications-open reminder.</p>
`;

            const sbiRecipient =
                process.env.SBI_INTEREST_RECIPIENT || 'sbi@nbcfc.org.za';

            try {
                await sendEmail({
                    to: sbiRecipient,
                    subject: 'New SBI Interest Sign-Up',
                    html,
                    text: `SBI Interest Sign-Up\nName: ${name}\nEmail: ${email}\nIP: ${ip}\nInterest ID: ${interestId}`,
                });
            } catch (mailError) {
                adminEmailSent = false;
                console.error('SBI admin notification email failed:', mailError);
            }
        }

        return NextResponse.json(
            {
                success: true,
                id: interestId,
                alreadyRegistered,
                adminEmailSent,
            },
            { status: alreadyRegistered ? 200 : 201 }
        );
    } catch (error) {
        console.error('SBI interest sign-up error:', error);
        return NextResponse.json({ success: false, error: 'Unexpected server error.' }, { status: 500 });
    }
}
