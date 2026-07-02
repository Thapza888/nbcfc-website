const https = require('https');

const apiKey = process.argv[2] || process.env.MAILGUN_API_KEY;
if (!apiKey) {
    console.error('Usage: node scripts/mailgun-check.js <API_KEY>');
    process.exit(1);
}

const domain = 'sandbox2777c4011ade47858de02b9cbe184199.mailgun.org';
const messageId = '<f4cd4d30-8ff0-5e40-839d-accaa7a6aee7@sandbox2777c4011ade47858de02b9cbe184199.mailgun.org>';
const recipient = 'thapelo@nbcfc.org.za';

function request(path) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'api.mailgun.net',
            path: `/v3/${domain}${path}`,
            headers: {
                'Authorization': 'Basic ' + Buffer.from(`api:${apiKey}`).toString('base64'),
            },
        };

        https.get(options, (res) => {
            let body = '';
            res.on('data', (d) => body += d);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body || '{}');
                    resolve({ statusCode: res.statusCode, body: json });
                } catch (e) {
                    resolve({ statusCode: res.statusCode, body: body });
                }
            });
        }).on('error', (err) => reject(err));
    });
}

(async () => {
    console.log('Querying Mailgun by message-id...');
    const msgPath = `/events?message-id=${encodeURIComponent(messageId)}`;
    const msgRes = await request(msgPath);
    console.log('== MESSAGE-ID RESPONSE ==');
    console.log(JSON.stringify(msgRes, null, 2));

    console.log('\nQuerying Mailgun by recipient...');
    const recPath = `/events?recipient=${encodeURIComponent(recipient)}`;
    const recRes = await request(recPath);
    console.log('== RECIPIENT RESPONSE ==');
    console.log(JSON.stringify(recRes, null, 2));
})();
