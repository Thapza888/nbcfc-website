import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';

function mailErrorMessage(err: unknown): string {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('authorized recipients') || msg.includes('421')) {
        return 'Email could not be delivered. The mail provider may need admin@nbcfc.org.za added as an authorized recipient.';
    }
    return msg || 'Unable to send email.';
}

async function sendContactNotification(opts: {
    subject: string;
    html: string;
    text: string;
}) {
    const contactRecipient = process.env.CONTACT_EMAIL_RECIPIENT?.trim() || 'admin@nbcfc.org.za';
    console.log(`contact-email: attempting delivery to ${contactRecipient}`);

    try {
        await sendEmail({ ...opts, to: contactRecipient });
        return { recipient: contactRecipient };
    } catch (primaryErr) {
        const fallback = process.env.EMAIL_RECIPIENT?.trim();
        const isDev = process.env.NODE_ENV === 'development';
        if (
            isDev &&
            fallback &&
            fallback.toLowerCase() !== contactRecipient.toLowerCase()
        ) {
            console.warn(
                `contact-email: delivery to ${contactRecipient} failed; retrying to EMAIL_RECIPIENT (${fallback}) for local dev.`,
                primaryErr
            );
            await sendEmail({ ...opts, to: fallback });
            return { recipient: fallback, devFallback: true };
        }
        throw primaryErr;
    }
}

export async function POST(req: Request) {
    try {
        const expected = process.env.SUREFORMS_WEBHOOK_SECRET;
        if (expected) {
            const provided = req.headers.get('x-sureforms-secret') || req.headers.get('x-webhook-secret') || '';
            if (!provided || provided !== expected) {
                console.warn('contact-email: webhook secret mismatch');
                return NextResponse.json(
                    { success: false, error: 'Unauthorized' },
                    { status: 401 }
                );
            }
        }

        const data = await req.json();

        const subject = data.subject || 'Website contact form';
        if (subject === 'Prayer Request') {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Prayer requests are submitted via Planning Center on the contact page.',
                },
                { status: 400 }
            );
        }

        const name = data.name || data.fullName || '';
        const email = data.email || '';
        const phone = data.phone || '';
        const message = data.message || data.body || '';

        const html = `
      <h2>Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name || '—'}</p>
      <p><strong>Email:</strong> ${email || '—'}</p>
      ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <div style="white-space:pre-wrap">${message || '—'}</div>
    `;

        await sendContactNotification({
            subject: `Contact: ${subject}`,
            html,
            text: JSON.stringify(data, null, 2),
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('contact-email error:', err);
        return NextResponse.json(
            { success: false, error: mailErrorMessage(err) },
            { status: 503 }
        );
    }
}
