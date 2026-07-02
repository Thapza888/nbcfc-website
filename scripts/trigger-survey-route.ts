import dotenv from 'dotenv';
// Load local environment variables
dotenv.config({ path: '.env.local' });

import { POST } from '../src/app/api/survey-email/route';

async function main() {
    const payload = {
        name: 'Automated Test - Series Survey',
        email: 'thapelo@nbcfc.org.za',
        answers: { q1: 'Yes', q2: 'No' },
        timestamp: new Date().toISOString(),
    };

    const fakeReq = {
        json: async () => payload,
        headers: {
            get: () => undefined,
        },
    } as any;

    try {
        const res = await POST(fakeReq);
        console.log('Survey route invoked.');
        if (res && typeof (res as any).json === 'function') {
            try {
                const body = await (res as any).json();
                console.log('Response body:', body);
            } catch (err) {
                console.log('Could not read response body:', err);
            }
        }
    } catch (err) {
        console.error('Error invoking survey route:', err);
        process.exitCode = 1;
    }
}

main();
