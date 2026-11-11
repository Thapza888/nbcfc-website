import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';
import { sendEmail } from '../../../lib/sendEmail';

/**
 * Legacy SureForms webhook receiver.
 *
 * This endpoint sends mail through the church's verified sending domain, so it
 * fails CLOSED. It previously read SUREFORMS_WEBHOOK_SECRET and skipped the
 * check entirely when that variable was unset — which made it an open,
 * unauthenticated email sender wherever the variable was not configured.
 */
const escapeHtml = (value: unknown): string =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

function secureEquals(a: string, b: string): boolean {
    const ab = Buffer.from(a);
    const bb = Buffer.from(b);
    if (ab.length !== bb.length) return false;
    return timingSafeEqual(ab, bb);
}

const MAX_SERIALIZED_CHARS = 4000;

export async function POST(req: Request) {
    try {
        const expected = process.env.SUREFORMS_WEBHOOK_SECRET;
        if (!expected) {
            console.error(
                'send-email: SUREFORMS_WEBHOOK_SECRET is not set — refusing to send. ' +
                'Set it in the environment and on the SureForms webhook to re-enable this endpoint.'
            );
            return NextResponse.json({ success: false, error: 'Unavailable' }, { status: 503 });
        }

        const provided =
            req.headers.get('x-sureforms-secret') || req.headers.get('x-webhook-secret') || '';
        if (!secureEquals(provided, expected)) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        const rawFormName = String(body.formName || 'Website Form');
        const subject = String(body.subject || `${rawFormName} submission`).slice(0, 200);
        const fields = body.fields || body;

        const serialized = JSON.stringify(fields, null, 2).slice(0, MAX_SERIALIZED_CHARS);
        const html = `<h2>${escapeHtml(rawFormName)}</h2><pre>${escapeHtml(serialized)}</pre>`;

        await sendEmail({
            subject,
            html,
            text: serialized,
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('send-email error:', err);
        return NextResponse.json({ success: false, error: 'Request failed' }, { status: 400 });
    }
}
