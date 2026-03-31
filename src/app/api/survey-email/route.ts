import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const data = await req.json();

        // Configure transporter using environment variables
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        // Format the email body
        const html = `<h2>Series Survey Submission</h2><pre>${JSON.stringify(data, null, 2)}</pre>`;

        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: 'thapelo@nbcfc.org.za',
            subject: 'New Series Survey Submission',
            html,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Survey email error:', error);
        if (error && error.response) {
            console.error('SMTP response:', error.response);
        }
        return NextResponse.json({ success: false, error: error?.toString(), details: error?.response });
    }
}
