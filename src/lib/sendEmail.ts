import nodemailer from 'nodemailer';
import { Resend } from 'resend';

type SendEmailOptions = {
    to?: string;
    cc?: string | string[];
    subject: string;
    text?: string;
    html?: string;
    from?: string;
};

let _transporter: nodemailer.Transporter | null = null;
let _usingTestAccount = false;
let _resend: Resend | null = null;

function getResend(): Resend | null {
    const key = process.env.RESEND_API_KEY?.trim();
    if (!key) return null;
    if (!_resend) _resend = new Resend(key);
    return _resend;
}

function defaultFrom(): string {
    return (
        process.env.RESEND_FROM?.trim() ||
        process.env.FROM_EMAIL?.trim() ||
        'NBCFC Website <onboarding@resend.dev>'
    );
}

async function sendViaResend(opts: SendEmailOptions, to: string) {
    const resend = getResend();
    if (!resend) return false;

    const from = opts.from || defaultFrom();
    const cc = opts.cc
        ? Array.isArray(opts.cc)
            ? opts.cc
            : [opts.cc]
        : undefined;

    const { data, error } = await resend.emails.send({
        from,
        to: [to],
        cc,
        subject: opts.subject,
        html: opts.html || opts.text || '',
        text: opts.text,
    });

    if (error) {
        throw new Error(error.message || 'Resend failed to send email.');
    }

    console.log(`sendEmail: Resend → ${to} (id: ${data?.id ?? 'ok'})`);
    return true;
}

async function getTransporter(): Promise<nodemailer.Transporter> {
    if (_transporter) return _transporter;

    if (process.env.SMTP_HOST) {
        const smtpUser = process.env.SMTP_USER?.trim();
        const smtpPass = process.env.SMTP_PASS?.trim();
        if (!smtpUser || !smtpPass) {
            throw new Error(
                'SMTP_HOST is configured, but SMTP_USER and SMTP_PASS must both be set to use SMTP.\n' +
                'If you want to use Resend instead, set RESEND_API_KEY and RESEND_FROM.'
            );
        }

        console.log(`sendEmail: using SMTP host=${process.env.SMTP_HOST} user=${smtpUser}`);
        _transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: smtpUser,
                pass: smtpPass,
            },
        });
        return _transporter;
    }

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
    const to = opts.to || process.env.EMAIL_RECIPIENT;
    if (!to) {
        throw new Error('No recipient configured. Set EMAIL_RECIPIENT or pass `to` to sendEmail().');
    }

    if (getResend()) {
        await sendViaResend(opts, to);
        return { via: 'resend' as const };
    }

    const transporter = await getTransporter();
    const from =
        opts.from ||
        process.env.FROM_EMAIL ||
        process.env.SMTP_USER ||
        (_usingTestAccount ? 'no-reply@example.com' : undefined);

    const info = await transporter.sendMail({
        from,
        to,
        ...(opts.cc ? { cc: opts.cc } : {}),
        subject: opts.subject,
        text: opts.text,
        html: opts.html,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
        console.log('sendEmail preview URL:', previewUrl);
    }

    return { via: 'smtp' as const, info, previewUrl };
}
