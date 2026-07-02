import dotenv from 'dotenv';
import { POST } from '../src/app/api/survey/route';

dotenv.config({ path: '.env.local' });

async function main() {
  const payload = {
    duration: '1-5 Years',
    attended: 'Yes',
    enjoyed: 'Loved the message and community',
  };

  const fakeReq = {
    json: async () => payload,
    headers: { get: () => undefined },
  } as any;

  try {
    const res = await POST(fakeReq);
    console.log('Invoked POST route, result:', res);
    if (res && typeof (res as any).json === 'function') {
      const body = await (res as any).json();
      console.log('Response body:', body);
    }
  } catch (err) {
    console.error('Error invoking survey route:', err);
    process.exit(1);
  }
}

main();
