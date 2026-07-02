import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/sendEmail';

export async function POST(req: Request) {
    try {
        // Optional webhook secret verification (set SUREFORMS_WEBHOOK_SECRET in env)
        const expected = process.env.SUREFORMS_WEBHOOK_SECRET;
        if (expected) {
            const provided = req.headers.get('x-sureforms-secret') || req.headers.get('x-webhook-secret') || '';
            if (!provided || provided !== expected) {
                console.warn('send-email: webhook secret mismatch');
                return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
            }
        }
        const body = await req.json();
        const formName = body.formName || 'Website Form';
        const subject = body.subject || `${formName} submission`;
        const fields = body.fields || body;

        const html = `<h2>${formName}</h2><pre>${JSON.stringify(fields, null, 2)}</pre>`;

        await sendEmail({
            subject,
            html,
            text: JSON.stringify(fields, null, 2),
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('send-email error:', err);
        return NextResponse.json({ success: false, error: String(err) });
    }
}
