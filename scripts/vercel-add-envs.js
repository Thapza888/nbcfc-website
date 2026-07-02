const fs = require('fs');
const https = require('https');

const [, , projectId, token] = process.argv;
if (!projectId || !token) {
    console.error('Usage: node scripts/vercel-add-envs.js <projectId> <token>');
    process.exit(1);
}

function parseEnvFile(path) {
    const text = fs.readFileSync(path, 'utf8');
    const lines = text.split(/\r?\n/);
    const out = {};
    for (let line of lines) {
        line = line.trim();
        if (!line || line.startsWith('#')) continue;
        const eq = line.indexOf('=');
        if (eq === -1) continue;
        const key = line.slice(0, eq).trim();
        let val = line.slice(eq + 1).trim();
        // Remove surrounding quotes
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        out[key] = val;
    }
    return out;
}

const env = parseEnvFile('.env.local');

const keys = [
    'SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_SECURE', 'FROM_EMAIL', 'EMAIL_RECIPIENT'
];

async function addEnv(key, value) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({ key, value: String(value), target: ['production'], type: 'encrypted' });
        const options = {
            hostname: 'api.vercel.com',
            path: `/v9/projects/${projectId}/env`,
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data),
            },
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (d) => body += d);
            res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    resolve(JSON.parse(body || '{}'));
                } else {
                    reject(new Error(`Status ${res.statusCode}: ${body}`));
                }
            });
        });

        req.on('error', (err) => reject(err));
        req.write(data);
        req.end();
    });
}

(async function () {
    for (const k of keys) {
        if (!(k in env)) {
            console.log(`Skipping ${k} — not found in .env.local`);
            continue;
        }
        try {
            const result = await addEnv(k, env[k]);
            console.log(`Added ${k}: id=${result.id || 'unknown'}`);
        } catch (err) {
            console.error(`Failed to add ${k}:`, err.message || err);
        }
    }
})();
