const https = require('https');
const { URL } = require('url');

const apiKey = process.argv[2] || process.env.MAILGUN_API_KEY;
if (!apiKey) {
    console.error('Usage: node scripts/mailgun-fetch-message.js <MAILGUN_API_KEY>');
    process.exit(1);
}

const domain = 'sandbox2777c4011ade47858de02b9cbe184199.mailgun.org';
const recipient = 'thapelo@nbcfc.org.za';

function getJson(path) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'api.mailgun.net',
            path,
            headers: {
                'Authorization': 'Basic ' + Buffer.from(`api:${apiKey}`).toString('base64'),
                'Accept': 'application/json',
            },
        };
        https.get(options, (res) => {
            let body = '';
            res.on('data', (d) => body += d);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(body || '{}'));
                } catch (err) {
                    reject(err);
                }
            });
        }).on('error', (err) => reject(err));
    });
}

function getRaw(urlStr) {
    return new Promise((resolve, reject) => {
        const u = new URL(urlStr);
        const options = {
            hostname: u.hostname,
            path: u.pathname + (u.search || ''),
            headers: {
                'Authorization': 'Basic ' + Buffer.from(`api:${apiKey}`).toString('base64'),
            },
        };
        https.get(options, (res) => {
            let body = '';
            res.on('data', (d) => body += d);
            res.on('end', () => resolve({ statusCode: res.statusCode, body }));
        }).on('error', (err) => reject(err));
    });
}

(async () => {
    try {
        const eventsPath = `/v3/${domain}/events?recipient=${encodeURIComponent(recipient)}&limit=1`;
        const events = await getJson(eventsPath);
        const item = events && events.items && events.items[0];
        if (!item) {
            console.error('No recent events found for', recipient);
            process.exit(1);
        }

        const storage = item.storage;
        if (!storage || !storage.url) {
            console.error('No storage URL available on the latest event. Full event:');
            console.error(JSON.stringify(item, null, 2));
            process.exit(1);
        }

        console.log('Found storage URL:', storage.url);
        console.log('Fetching raw message from Mailgun storage...');
        const raw = await getRaw(storage.url);
        console.log('\n--- RAW MESSAGE (first 8000 chars) ---\n');
        console.log(raw.body.slice(0, 8000));
        if (raw.body.length > 8000) console.log('\n--- (truncated) ---');
    } catch (err) {
        console.error('Error fetching message:', err);
        process.exit(1);
    }
})();
