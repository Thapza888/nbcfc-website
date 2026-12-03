import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { prisma } from '../../../../lib/prisma';
import { sendEmail } from '../../../../lib/sendEmail';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 60;

const DEFAULT_OPEN_DATE = '2026-10-04T00:00:00+02:00';
const DEFAULT_APPLICATION_URL = 'https://www.nbcfc.co.za/sbi-form';
const DEFAULT_BATCH_SIZE = 100;

// Typed from the generated client — the model is in prisma/schema.prisma.
const sbiInterestDelegate = prisma.sbiInterest;

// Vercel Cron Jobs always invoke the route with a GET, so a GET that answers
// 405 left this reminder dead in production for months. Both the scheduled GET
// and a manual POST now run the same handler.
//
// The scheduled request carries `Authorization: Bearer $CRON_SECRET`, but the
// route previously preferred SBI_REMINDER_SECRET when it was set — which it is,
// to a different value — so the cron failed authorisation even when it did
// reach the code. The check now accepts EITHER configured secret, compared in
// constant time.

function constantTimeEqual(a: string, b: string): boolean {
    const x = Buffer.from(a);
    const y = Buffer.from(b);
    if (x.length !== y.length) {
        timingSafeEqual(Buffer.alloc(Math.max(x.length, y.length)), Buffer.alloc(Math.max(x.length, y.length)));
        return false;
    }
    return timingSafeEqual(x, y);
}

function isAuthorized(req: Request) {
    const candidates = [process.env.CRON_SECRET, process.env.SBI_REMINDER_SECRET]
        .map((s) => (s || '').trim())
        .filter(Boolean);
    if (candidates.length === 0) {
        return false;
    }

    const auth = req.headers.get('authorization') || '';
    const bearer = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    const custom = req.headers.get('x-reminder-secret') || req.headers.get('x-cron-secret') || '';
    const provided = [bearer, custom].filter(Boolean);
    if (provided.length === 0) {
        return false;
    }

    // No early return: every candidate is compared so timing cannot reveal
    // which secret matched (or that none did).
    let ok = false;
    for (const p of provided) {
        for (const c of candidates) {
            if (constantTimeEqual(p, c)) ok = true;
        }
    }
    return ok;
}

function getOpenDate() {
    const configured = process.env.SBI_APPLICATION_OPEN_DATE || DEFAULT_OPEN_DATE;
    const parsed = new Date(configured);
    if (!Number.isNaN(parsed.getTime())) {
        return parsed;
    }
    return new Date(DEFAULT_OPEN_DATE);
}

function getBatchSize() {
    const raw = Number(process.env.SBI_REMINDER_BATCH_SIZE || DEFAULT_BATCH_SIZE);
    if (Number.isNaN(raw)) return DEFAULT_BATCH_SIZE;
    return Math.max(1, Math.min(500, Math.floor(raw)));
}

function firstName(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return 'there';
    return trimmed.split(/\s+/)[0];
}

function buildReminderEmail(name: string, applicationUrl: string) {
    const recipientName = firstName(name);
    const subject = 'SBI Applications Are Open';
    const html = `
    <h2>SBI Applications Are Open</h2>
    <p>Hi ${recipientName},</p>
    <p>
      Applications for Supernatural Bible Institute are now open.
      You can apply using the link below:
    </p>
    <p><a href="${applicationUrl}">${applicationUrl}</a></p>
    <p>We are excited to see what God will do through this next season.</p>
    <p>Blessings,<br/>NBCFC Team</p>
  `;
    const text = [
        'SBI Applications Are Open',
        '',
        `Hi ${recipientName},`,
        'Applications for Supernatural Bible Institute are now open.',
        `Apply here: ${applicationUrl}`,
        '',
        'Blessings,',
        'NBCFC Team',
    ].join('\n');

    return { subject, html, text };
}

async function handle(req: Request) {
    try {
        if (!isAuthorized(req)) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
        }

        const openDate = getOpenDate();
        const now = new Date();
        if (now < openDate) {
            return NextResponse.json({
                success: true,
                skipped: true,
                reason: 'Applications are not open yet.',
                opensAt: openDate.toISOString(),
            });
        }

        const batchSize = getBatchSize();
        const pending = await sbiInterestDelegate.findMany({
            where: { notifiedAt: null },
            orderBy: { createdAt: 'asc' },
            take: batchSize,
        });

        if (pending.length === 0) {
            return NextResponse.json({
                success: true,
                sent: 0,
                failed: 0,
                processed: 0,
                remaining: 0,
            });
        }

        const applicationUrl = process.env.SBI_APPLICATION_URL || DEFAULT_APPLICATION_URL;
        let sent = 0;
        let failed = 0;

        for (const record of pending) {
            const emailContent = buildReminderEmail(record.name, applicationUrl);

            try {
                await sendEmail({
                    to: record.email,
                    subject: emailContent.subject,
                    html: emailContent.html,
                    text: emailContent.text,
                });

                sent += 1;
                await sbiInterestDelegate.update({
                    where: { id: record.id },
                    data: {
                        notifiedAt: new Date(),
                        notifyAttempts: { increment: 1 },
                        lastNotifyError: null,
                    },
                });
            } catch (error) {
                failed += 1;
                console.error(`SBI reminder send failed for ${record.id}:`, error);

                await sbiInterestDelegate
                    .update({
                        where: { id: record.id },
                        data: {
                            notifyAttempts: { increment: 1 },
                            lastNotifyError: String(error).slice(0, 500),
                        },
                    })
                    .catch((updateError: unknown) => {
                        console.error(`SBI reminder failure-state update failed for ${record.id}:`, updateError);
                    });
            }
        }

        const remaining = await sbiInterestDelegate.count({ where: { notifiedAt: null } });
        return NextResponse.json({
            success: true,
            sent,
            failed,
            processed: pending.length,
            remaining,
            opensAt: openDate.toISOString(),
        });
    } catch (error) {
        console.error('SBI reminders route error:', error);
        return NextResponse.json({ success: false, error: 'Unexpected server error.' }, { status: 500 });
    }
}

// GET is what Vercel Cron calls; POST stays for manual/replay runs. Same work.
export async function GET(req: Request) {
    return handle(req);
}

export async function POST(req: Request) {
    return handle(req);
}
