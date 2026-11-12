import { NextRequest, NextResponse } from 'next/server';

/**
 * PayFast Instant Payment Notification (IPN) endpoint.
 * PayFast POSTs payment data here after each transaction.
 *
 * Set this URL in your PayFast merchant dashboard as the Notify URL:
 *   https://nbcfc.co.za/api/payfast/notify
 *
 * ── Security posture, stated rather than implied ─────────────────────────────
 *
 * This handler has NO EFFECT. It acknowledges the notification and records a
 * non-identifying summary of a few PayFast fields. That is deliberate, and it is
 * the only thing that makes a public, unauthenticated POST acceptable at this
 * address. Two rules follow from it, and they are rules, not preferences:
 *
 *   1. DO NOT give this route a side effect — no email, no database write, no
 *      fulfilment, no analytics — until `references/security-pass.md` §6 is
 *      satisfied: the signature verified against the RAW body *before* parsing,
 *      a timestamp window, and a store of processed `pf_payment_id`s so replays
 *      are rejected. **None of those three exist here today.** They are not
 *      implemented because the scheme cannot be written correctly from what this
 *      repository knows: it needs PayFast's ITN signing algorithm and the
 *      merchant passphrase, neither of which is in the tree. Rather than ship a
 *      signature check that might be silently wrong — which would look like a
 *      control while failing closed on real notifications, or worse, open on
 *      forged ones — the check is absent and the route is inert. Recorded as an
 *      open G4 item in DESIGN.md §13.12.
 *
 *   2. It logs no field values other than the ones allowlisted below. The ITN
 *      body carries the payer's first and last name, email address, cell number
 *      and the amount; §13 forbids PII in logs. The previous version
 *      `console.log`ged the entire raw body on every request.
 *
 * Configuration confirmed against the live giving form, not assumed:
 * `src/pages/Giving/Giving.jsx` POSTs to `https://payment.payfast.io/eng/process`
 * with `receiver=10092253` and `notify_url=https://nbcfc.co.za/api/payfast/notify`.
 */

/**
 * A real ITN body is roughly 1 KB. The cap sits far above that so a legitimate
 * notification is never near it, and low enough that a forged oversized POST
 * cannot be used to fill the log or hold memory in the handler.
 */
const MAX_BODY_BYTES = 16 * 1024;

/**
 * The only field names that may be logged. These are PayFast's own identifiers
 * plus the transaction amount and our own `item_name` string — no payer data.
 * Everything not on this list is dropped *by name*, so a future field added to
 * the ITN cannot start leaking simply because nobody revisited this file.
 */
const LOGGABLE_FIELDS = [
    'm_payment_id',
    'pf_payment_id',
    'payment_status',
    'amount_gross',
    'item_name',
] as const;

const MAX_FIELD_CHARS = 64;

/**
 * Every response carries no-store. A notification body is not a document, and an
 * intermediary must never hold one.
 */
function ack(): NextResponse {
    return new NextResponse(null, {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
    });
}

export async function POST(request: NextRequest) {
    const receivedAt = new Date().toISOString();

    try {
        const declared = Number(request.headers.get('content-length') ?? '0');
        if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
            console.warn(
                `[PayFast Notify] ${receivedAt} unverified — rejected: content-length ${declared} exceeds ${MAX_BODY_BYTES}`,
            );
            return ack();
        }

        // PayFast sends `application/x-www-form-urlencoded`. Read it as text and
        // only then parse, so the size check is on real bytes rather than on a
        // header the sender controls.
        const body = await request.text();
        if (body.length > MAX_BODY_BYTES) {
            console.warn(
                `[PayFast Notify] ${receivedAt} unverified — rejected: body ${body.length} bytes exceeds ${MAX_BODY_BYTES}`,
            );
            return ack();
        }

        const params = new URLSearchParams(body);
        const summary: Record<string, string> = {};
        for (const field of LOGGABLE_FIELDS) {
            const value = params.get(field);
            if (value !== null) summary[field] = value.slice(0, MAX_FIELD_CHARS);
        }

        // The word "unverified" is in every line on purpose: nothing here has
        // established that PayFast sent this, and the log must not read as
        // though it had.
        console.log(
            `[PayFast Notify] ${receivedAt} unverified — acknowledged, no action taken`,
            JSON.stringify(summary),
        );

        // PayFast expects 200 with an empty body to confirm receipt.
        return ack();
    } catch (error) {
        console.error(`[PayFast Notify] ${receivedAt} — error handling notification:`, error);
        // Still 200: a non-2xx makes PayFast retry, and a parse failure is not
        // something a retry fixes.
        return ack();
    }
}

// PayFast only sends POST — block other methods.
export async function GET() {
    return new NextResponse('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'POST', 'Cache-Control': 'no-store' },
    });
}

export async function HEAD() {
    return new NextResponse(null, {
        status: 405,
        headers: { Allow: 'POST', 'Cache-Control': 'no-store' },
    });
}
