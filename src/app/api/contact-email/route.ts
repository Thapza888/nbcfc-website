import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';

export async function POST(req: Request) {
    try {
        // Optional webhook secret verification (set SUREFORMS_WEBHOOK_SECRET in env)
        const expected = process.env.SUREFORMS_WEBHOOK_SECRET;
        if (expected) {
            const provided = req.headers.get('x-sureforms-secret') || req.headers.get('x-webhook-secret') || '';
            if (!provided || provided !== expected) {
                console.warn('contact-email: webhook secret mismatch');
                return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
            }
        }

        const data = await req.json();

        const name = data.name || data.fullName || '';
        const email = data.email || '';
        const phone = data.phone || '';
        const subject = data.subject || 'Website contact form';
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

        await sendEmail({
            to: 'admin@nbcfc.org.za',
            subject: `Contact: ${subject}`,
            html,
            text: JSON.stringify(data, null, 2),
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('contact-email error:', err);
        return NextResponse.json({ success: false, error: String(err) });
    }
}
