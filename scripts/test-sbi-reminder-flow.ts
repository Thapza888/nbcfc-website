import dotenv from 'dotenv';

dotenv.config({ path: '.env.local', override: true });

async function main() {
    const { POST: submitInterest } = await import('../src/app/api/sbi-interest/route');
    const { POST: sendReminders } = await import('../src/app/api/sbi-interest/reminders/route');

    const email = process.env.SBI_TEST_EMAIL || process.env.EMAIL_RECIPIENT || `sbi-test-${Date.now()}@example.com`;

    const signupReq = new Request('http://localhost/api/sbi-interest', {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            'x-forwarded-for': '127.0.0.1',
            'user-agent': 'sbi-e2e-test-script',
        },
        body: JSON.stringify({
            name: 'SBI Test User',
            email,
            website: '',
        }),
    });

    const signupRes = await submitInterest(signupReq);
    const signupBody = await signupRes.json();

    const secret = process.env.SBI_REMINDER_SECRET || process.env.CRON_SECRET || '';
    if (!secret) {
        throw new Error('Missing SBI_REMINDER_SECRET/CRON_SECRET');
    }

    // Force reminder eligibility for this local test run only.
    process.env.SBI_APPLICATION_OPEN_DATE = '2026-01-01T00:00:00+02:00';

    const reminderReq = new Request('http://localhost/api/sbi-interest/reminders', {
        method: 'POST',
        headers: {
            authorization: `Bearer ${secret}`,
        },
    });

    const reminderRes = await sendReminders(reminderReq);
    const reminderBody = await reminderRes.json();

    console.log(
        JSON.stringify(
            {
                signupStatus: signupRes.status,
                signupBody,
                reminderStatus: reminderRes.status,
                reminderBody,
            },
            null,
            2,
        ),
    );
}

main().catch((error) => {
    console.error('SBI reminder flow test failed:', error);
    process.exit(1);
});
