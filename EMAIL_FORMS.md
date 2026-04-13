Email forms: how to send form responses to your chosen email

Overview
--------
This repo now includes a shared server-side email helper and a generic API route you can use for all forms to send submissions to a single email address you configure via environment variables.

Files added/updated
- `src/lib/sendEmail.ts` — shared Nodemailer helper (reads SMTP_* and EMAIL_RECIPIENT env).
- `src/app/api/send-email/route.ts` — generic form POST endpoint. POST JSON { formName, subject?, fields }.
- `src/app/api/sbi-interest/route.ts` and `src/app/api/survey-email/route.ts` — refactored to use the helper. `survey-email` supports a dedicated `SERIES_SURVEY_RECIPIENT` override.
- `src/app/api/sbi-interest/reminders/route.ts` — protected endpoint that sends "applications open" reminders to stored SBI interest signups.

Environment variables
---------------------
Add the following to your `.env.local` (Vercel environment variables or local `.env.local`) and replace values with your SMTP provider and recipient email:

- `SMTP_HOST` — SMTP hostname (e.g., `smtp.sendgrid.net`, `smtp.gmail.com`)
- `SMTP_PORT` — SMTP port (587 recommended)
- `SMTP_SECURE` — `false` for 587, `true` for 465
- `SMTP_USER` — SMTP username
- `SMTP_PASS` — SMTP password
- `FROM_EMAIL` — optional From address (defaults to `SMTP_USER`)
- `EMAIL_RECIPIENT` — the address that all form responses will be sent to
- `SERIES_SURVEY_RECIPIENT` — optional dedicated recipient for `/api/survey-email` (fallback: `admin@nbcfc.org.za`)
- `SBI_APPLICATION_OPEN_DATE` — optional ISO date/time for reminder activation (default: `2026-10-04T00:00:00+02:00`)
- `SBI_APPLICATION_URL` — optional URL included in reminder emails (default: `https://www.nbcfc.co.za/sbi-form`)
- `SBI_REMINDER_BATCH_SIZE` — optional max reminders per run (default: `100`)
- `SBI_REMINDER_SECRET` or `CRON_SECRET` — secret required to call `/api/sbi-interest/reminders`

Usage (client-side)
-------------------
Example: a form can POST to the generic endpoint:

```js
// Example client submission (React)
async function submitForm(data) {
  const payload = {
    formName: 'Contact',
    subject: 'New contact form submission',
    fields: data,
  };

  const res = await fetch('/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
```

Notes and recommendations
-------------------------
- If you already have per-form API endpoints (like `sbi-interest`), they were updated to use the shared helper and will send to `EMAIL_RECIPIENT`.
- For production, using a reliable transactional email provider (SendGrid, Postmark, Mailgun) is recommended. Use their SMTP credentials or an API-based integration.
- If you expect high volume, consider a provider with webhooks and retry logic.
- `sbi-interest` now stores signups in the database and deduplicates by normalized email so reminder runs can be safely retried.
- If using Vercel Cron, set `CRON_SECRET` (or `SBI_REMINDER_SECRET`) so only authorized reminder runs can execute.

If you want, I can:
- Update all client form components in the repo to post to `/api/send-email` (I can do this incrementally and open PR-style patches), or
- Keep per-form endpoints and leave client code unchanged (they now respect `EMAIL_RECIPIENT`).

Next step: set `EMAIL_RECIPIENT` and SMTP env vars in Vercel (or `.env.local`) and test a submission.
