import dotenv from 'dotenv';
import { sendEmail } from '../src/lib/sendEmail';

// Load local environment variables (prefer .env.local for dev)
dotenv.config({ path: '.env.local' });

async function main() {
    const payload = {
        name: 'Thapelo Tester',
        email: 'thapelo@nbcfc.org.za',
        message: 'This is a test submission for Series Discussions Survey (automated test).',
        timestamp: new Date().toISOString(),
    };

    try {
        const result = await sendEmail({
            to: 'thapelo@nbcfc.org.za',
            subject: 'Test: Series Survey Submission',
            text: JSON.stringify(payload, null, 2),
            html: `<h2>Series Survey Test</h2><pre>${JSON.stringify(payload, null, 2)}</pre>`,
        });
        console.log('sendEmail result (info.messageId):', result.info?.messageId);
        if (result.previewUrl) console.log('Preview URL:', result.previewUrl);
    } catch (err) {
        console.error('Error sending test email:', err);
        process.exit(1);
    }
}

main();
