import { NextRequest, NextResponse } from 'next/server';

/**
 * PayFast Instant Payment Notification (IPN) endpoint.
 * PayFast POSTs payment data here after each transaction.
 *
 * Set this URL in your PayFast merchant dashboard as the Notify URL:
 *   https://www.nbcfc.co.za/api/payfast/notify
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
 *      That rule is enforced by `NOTIFY_ACTIONS_ENABLED` below, not by this
 *      paragraph. A comment cannot stop the next commit.
 *
 *   2. It logs no field values other than the ones allowlisted below. The ITN
 *      body carries the payer's first and last name, email address, cell number
 *      and the amount; §13 forbids PII in logs.
 *
 * Configuration confirmed against the live giving form, not assumed:
 * `src/pages/Giving/Giving.jsx` POSTs to `https://payment.payfast.io/eng/process`
 * with `receiver=10092253` and `notify_url=https://www.nbcfc.co.za/api/payfast/notify`
 * — the `www` host, because the apex 307-redirects to it and an ITN POST should
 * not depend on the provider following a redirect.
 */

/**
 * A real ITN body is roughly 1 KB. The cap sits far above that so a legitimate
 * notification is never near it, and low enough that a forged oversized POST
 * cannot be used to fill the log or hold memory in the handler.
 *
 * It is a cap on **bytes actually received**, enforced while the stream is read
 * (see `readCappedText`), not on `String.length` and not on the sender's
 * `content-length`. Both of those were the earlier mistake: a body of 30 KB of
 * 4-byte UTF-8 has a `String.length` of under 8,000 and would have passed a
 * code-unit check, and a chunked request carries no `content-length` at all.
 */
const MAX_BODY_BYTES = 16 * 1024;

/**
 * The only field names that may be logged: PayFast's own identifiers plus the
 * transaction amount. No payer data.
 *
 * Everything not on this list is dropped *by name*, so a future field added to
 * the ITN cannot start leaking simply because nobody revisited this file.
 *
 * `item_name` was on this list and is deliberately gone. A security pass pointed
 * out that it is the one allowlisted field whose value the *payer* controls, so
 * `item_name=someone@example.com` would have written an email address into our
 * log. Nothing consumes the value, so nothing is lost by dropping it.
 */
const LOGGABLE_FIELDS = [
    'm_payment_id',
    'pf_payment_id',
    'payment_status',
    'amount_gross',
] as const;

const MAX_FIELD_CHARS = 64;

/**
 * The gate. Everything this route does is observation; this is the single place
 * a side effect would have to pass through, and it is shut.
 *
 * Typed `boolean` rather than inferred, so the branch below stays reachable to
 * the compiler and to ESLint — the point of naming a flag is that changing it is
 * a visible, reviewable decision, not that the branch disappears.
 *
 * Flipping it does not silently activate anything: `applyNotification` throws.
 */
const NOTIFY_ACTIONS_ENABLED: boolean = false;

/**
 * §6 is not satisfied, so there is nothing to run. If someone enables the gate
 * above without first implementing the signature check, the timestamp window and
 * the replay store, this throws instead of half-working — a loud failure rather
 * than a route that looks like it verifies things and does not.
 */
function applyNotification(): void {
    throw new Error(
        'PayFast notification actions are not implemented. references/security-pass.md §6 requires a signature check against the raw body, a timestamp window and a store of processed pf_payment_ids before this route may act on a notification.',
    );
}

/**
 * `JSON.stringify` escapes C0 controls and \n but **not** U+0085 (NEL), U+2028
 * and U+2029, which are line terminators in some log consumers. A field value
 * carrying one could therefore break a log line in two. They are escaped
 * explicitly; nothing legitimate in these five fields contains them.
 */
const LINE_BREAKERS = /[\u0085\u2028\u2029]/g;
const escapeLineBreakers = (value: string): string =>
    value.replace(LINE_BREAKERS, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);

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

/**
 * Read the body, counting real bytes, and abandon it the moment the cap is
 * passed — so an oversized POST is never fully buffered.
 *
 * Returns `{ text }` or `{ tooLarge }`; there is no throwing path.
 */
async function readCappedText(
    request: NextRequest,
    limit: number,
): Promise<{ text: string } | { tooLarge: true }> {
    const reader = request.body?.getReader();
    if (!reader) return { text: '' };

    const chunks: Uint8Array[] = [];
    let total = 0;

    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        total += value.byteLength;
        if (total > limit) {
            await reader.cancel();
            return { tooLarge: true };
        }
        chunks.push(value);
    }

    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
        merged.set(chunk, offset);
        offset += chunk.byteLength;
    }
    return { text: new TextDecoder().decode(merged) };
}

export async function POST(request: NextRequest) {
    const receivedAt = new Date().toISOString();

    try {
        // Cheap rejection first: a truthful content-length over the cap never
        // needs its body read. It is only an optimisation — the authoritative
        // check is `readCappedText`, because this header is the sender's claim.
        const declared = Number(request.headers.get('content-length') ?? '0');
        if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
            console.warn(
                `[PayFast Notify] ${receivedAt} unverified — rejected: content-length ${declared} exceeds ${MAX_BODY_BYTES}`,
            );
            return ack();
        }

        const read = await readCappedText(request, MAX_BODY_BYTES);
        if ('tooLarge' in read) {
            console.warn(
                `[PayFast Notify] ${receivedAt} unverified — rejected: body exceeded ${MAX_BODY_BYTES} bytes`,
            );
            return ack();
        }

        // PayFast sends `application/x-www-form-urlencoded`.
        const params = new URLSearchParams(read.text);
        const summary: Record<string, string> = {};
        for (const field of LOGGABLE_FIELDS) {
            const value = params.get(field);
            if (value !== null) summary[field] = escapeLineBreakers(value.slice(0, MAX_FIELD_CHARS));
        }

        // ── The gate ─────────────────────────────────────────────────────────
        // Everything above is observation. Everything that would *act* on a
        // notification belongs below, behind this flag, and §6 must be satisfied
        // first. While the flag is false the route stays inert, which is the
        // property that makes a public unauthenticated POST acceptable here.
        if (NOTIFY_ACTIONS_ENABLED) {
            applyNotification();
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
