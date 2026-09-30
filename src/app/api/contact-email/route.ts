import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';
import { prisma } from '../../../lib/prisma';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 10;
const rateMap = new Map<string, { first: number; count: number }>();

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

function mailErrorMessage(err: unknown): string {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('authorized recipients') || msg.includes('421')) {
        return 'Email could not be delivered. The mail provider may need admin@nbcfc.org.za added as an authorized recipient.';
    }
    return msg || 'Unable to send email.';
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

        const expected = process.env.SUREFORMS_WEBHOOK_SECRET;
        if (expected) {
            const provided = req.headers.get('x-sureforms-secret') || req.headers.get('x-webhook-secret') || '';
            if (!provided || provided !== expected) {
                console.warn('contact-email: webhook secret mismatch');
                return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
            }
        }

        const data = await req.json().catch(() => null);
        if (!data || typeof data !== 'object') {
            return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
        }

        const subject = normalizeText(data.subject) || 'General Inquiry';
        if (subject === 'Prayer Request') {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Prayer requests are submitted via Planning Center on the contact page.',
                },
                { status: 400 }
            );
        }

        const name = normalizeText(data.name || data.fullName);
        const email = normalizeText(data.email);
        const phone = normalizeText(data.phone);
        const message = typeof data.message === 'string' ? data.message.trim() : '';

        if (name.length < 2 || name.length > 120) {
            return NextResponse.json({ success: false, error: 'Please enter a valid name.' }, { status: 400 });
        }
        if (!isValidEmail(email) || email.length > 254) {
            return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
        }
        if (message.length < 15 || message.length > 5000) {
            return NextResponse.json(
                { success: false, error: 'Please provide a message of at least 15 characters.' },
                { status: 400 }
            );
        }

        const userAgent = req.headers.get('user-agent') || '';

        // 1) NEON — save the message first.
        let savedId = '';
        try {
            const saved = await prisma.contactMessage.create({
                data: { name, email, subject, message, sourceIp: ip, userAgent },
            });
            savedId = saved.id;
        } catch (dbError) {
            console.error('contact-email DB error:', dbError);
            return NextResponse.json(
                { success: false, error: 'Could not save your message right now. Please try again later.' },
                { status: 503 }
            );
        }

        // 2) RESEND — notify admin@nbcfc.org.za.
        const contactRecipient = process.env.CONTACT_EMAIL_RECIPIENT?.trim() || 'admin@nbcfc.org.za';
        const html = `
      <h2>Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <div style="white-space:pre-wrap">${message}</div>
      <hr />
      <p style="color:#888;font-size:12px">Saved to Neon as ${savedId}</p>
    `;

        let emailSent = false;
        let emailError: string | null = null;
        try {
            await sendEmail({
                to: contactRecipient,
                subject: `Contact: ${subject}`,
                html,
                text: `Contact Form Submission\nName: ${name}\nEmail: ${email}\n${phone ? `Phone: ${phone}\n` : ''}Subject: ${subject}\n\n${message}`,
            });
            emailSent = true;
        } catch (mailError) {
            emailError = mailErrorMessage(mailError);
            console.error('contact-email send error:', mailError);
        }

        try {
            await prisma.contactMessage.update({
                where: { id: savedId },
                data: { emailSent, emailError },
            });
        } catch (updateError) {
            console.error('contact-email status update error:', updateError);
        }

        if (!emailSent) {
            return NextResponse.json(
                { success: false, error: emailError || 'Unable to send email.', id: savedId },
                { status: 503 }
            );
        }

        return NextResponse.json({ success: true, id: savedId });
    } catch (err) {
        console.error('contact-email error:', err);
        return NextResponse.json(
            { success: false, error: mailErrorMessage(err) },
            { status: 503 }
        );
    }
}
