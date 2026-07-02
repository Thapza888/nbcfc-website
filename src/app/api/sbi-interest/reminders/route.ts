import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { sendEmail } from '../../../../lib/sendEmail';

const DEFAULT_OPEN_DATE = '2026-10-04T00:00:00+02:00';
const DEFAULT_APPLICATION_URL = 'https://www.nbcfc.co.za/sbi-form';
const DEFAULT_BATCH_SIZE = 100;

const sbiInterestDelegate = (prisma as unknown as { sbiInterest: any }).sbiInterest;

function getReminderSecret() {
    return process.env.SBI_REMINDER_SECRET || process.env.CRON_SECRET || '';
}

function isAuthorized(req: Request) {
    const expected = getReminderSecret();
    if (!expected) {
        return false;
    }

    const auth = req.headers.get('authorization') || '';
    const bearer = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    const custom = req.headers.get('x-reminder-secret') || req.headers.get('x-cron-secret') || '';
    return bearer === expected || custom === expected;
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

export async function POST(req: Request) {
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

export async function GET() {
    return NextResponse.json({ success: false, error: 'Method Not Allowed' }, { status: 405 });
}
