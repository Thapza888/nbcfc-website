import { NextRequest, NextResponse } from 'next/server';

/**
 * PayFast Instant Payment Notification (IPN) endpoint.
 * PayFast POSTs payment data here after each transaction.
 *
 * Set this URL in your PayFast merchant dashboard as the Notify URL:
 *   https://nbcfc.co.za/api/payfast/notify
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.text();

        // Log the notification (helpful for debugging)
        console.log('[PayFast Notify]', new Date().toISOString(), body);

        // PayFast expects a 200 OK with no content to confirm receipt.
        return new NextResponse(null, { status: 200 });
    } catch (error) {
        console.error('[PayFast Notify] Error:', error);
        return new NextResponse(null, { status: 200 }); // Always return 200 to PayFast
    }
}

// PayFast only sends POST — block other methods
export async function GET() {
    return new NextResponse('Method Not Allowed', { status: 405 });
}
