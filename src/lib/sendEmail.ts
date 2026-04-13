import nodemailer from 'nodemailer';

type SendEmailOptions = {
    to?: string;
    subject: string;
    text?: string;
    html?: string;
    from?: string;
};

let _transporter: nodemailer.Transporter | null = null;
let _usingTestAccount = false;

async function getTransporter(): Promise<nodemailer.Transporter> {
    if (_transporter) return _transporter;

    if (process.env.SMTP_HOST) {
        _transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === 'true',
            auth: process.env.SMTP_USER
                ? {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                }
                : undefined,
        });
        return _transporter;
    }

    // No SMTP configured — create an Ethereal test account for local testing.
    const testAccount = await nodemailer.createTestAccount();
    _transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });
    _usingTestAccount = true;
    console.log('sendEmail: using Ethereal test account for local testing.');
    return _transporter;
}

export async function sendEmail(opts: SendEmailOptions) {
    const transporter = await getTransporter();
    const to = opts.to || process.env.EMAIL_RECIPIENT;
    if (!to) throw new Error('No recipient configured. Set EMAIL_RECIPIENT or pass `to` to sendEmail().');
    const from = opts.from || process.env.FROM_EMAIL || process.env.SMTP_USER || (_usingTestAccount ? 'no-reply@example.com' : undefined);

    const info = await transporter.sendMail({
        from,
        to,
        subject: opts.subject,
        text: opts.text,
        html: opts.html,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
        console.log('sendEmail preview URL:', previewUrl);
    }

    return { info, previewUrl };
}
