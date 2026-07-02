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
**Recommended: Resend** (replaces Mailgun sandbox limits). Add to `.env.local` and Vercel:

- `RESEND_API_KEY` — from [Resend API Keys](https://resend.com/api-keys)
- `RESEND_FROM` — e.g. `NBCFC Website <onboarding@resend.dev>` until `nbcfc.co.za` is verified in Resend
- `EMAIL_RECIPIENT` — default inbox for forms
- `WEBSITE_FEEDBACK_RECIPIENT` — “Rate our website” tab (default: same as `EMAIL_RECIPIENT`)

When `RESEND_API_KEY` is set, all routes using `sendEmail` use Resend first. SMTP is only used if Resend is not configured.

**Legacy SMTP (optional fallback):**

- `SMTP_HOST` — SMTP hostname (e.g., `smtp.sendgrid.net`, `smtp.gmail.com`)
- `SMTP_PORT` — SMTP port (587 recommended)
- `SMTP_SECURE` — `false` for 587, `true` for 465
- `SMTP_USER` — SMTP username
- `SMTP_PASS` — SMTP password
- `FROM_EMAIL` — optional From address (defaults to `SMTP_USER`)
- `EMAIL_RECIPIENT` — the address that all form responses will be sent to
- `SBI_INTEREST_RECIPIENT` — dedicated recipient for `/api/sbi-interest` (fallback: `sbi@nbcfc.org.za`)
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
- `sbi-interest` sends admin notifications to `SBI_INTEREST_RECIPIENT` (default `sbi@nbcfc.org.za`), not the global `EMAIL_RECIPIENT`.
- For production, using a reliable transactional email provider (SendGrid, Postmark, Mailgun) is recommended. Use their SMTP credentials or an API-based integration.
- If you expect high volume, consider a provider with webhooks and retry logic.
- `sbi-interest` now stores signups in the database and deduplicates by normalized email so reminder runs can be safely retried.
- If using Vercel Cron, set `CRON_SECRET` (or `SBI_REMINDER_SECRET`) so only authorized reminder runs can execute.

If you want, I can:
- Update all client form components in the repo to post to `/api/send-email` (I can do this incrementally and open PR-style patches), or
- Keep per-form endpoints and leave client code unchanged (they now respect `EMAIL_RECIPIENT`).

Next step: set `EMAIL_RECIPIENT` and SMTP env vars in Vercel (or `.env.local`) and test a submission.
