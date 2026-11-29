// Email templates for the pledge feature.

import { sendEmail } from '../sendEmail';
import { formatRand } from './format';

function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://nbcfc.co.za')
  );
}

type PledgeConfirmedArgs = {
  firstName: string;
  surname: string;
  email: string;
  monthlyCents: number;
  totalCents: number;
  /** The term the total was derived over: 3, 6 or 12. */
  months: number;
  /** The project the pledge is counted against, when the pledger named one. */
  projectName?: string | null;
};

export async function sendPledgerConfirmationEmail(args: PledgeConfirmedArgs): Promise<{ ok: boolean; error?: string }> {
  const monthly = formatRand(args.monthlyCents);
  const total = formatRand(args.totalCents);
  const projectRow = args.projectName
    ? `<tr><td style="padding: 4px 16px 4px 0; color: #6b7280;">Project</td><td style="padding: 4px 0; font-weight: 600;">${args.projectName}</td></tr>`
    : '';
  const url = `${siteUrl()}/pledge`;

  const subject = `Your pledge towards the new NBCFC campus — ${total}`;
  const html = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 540px; margin: 0 auto; color: #1a1a1a;">
  <h2 style="font-family: 'Montserrat', sans-serif; margin: 0 0 16px 0;">Thank you, ${args.firstName}.</h2>
  <p>We're grateful for your pledge towards the new NBCFC campus. Your commitment brings us one step closer to a place where more people can encounter God, live in freedom, discover their purpose, and make a difference.</p>
  <table cellpadding="0" cellspacing="0" style="border-collapse: collapse; margin: 24px 0; font-variant-numeric: tabular-nums;">
    ${projectRow}
    <tr><td style="padding: 4px 16px 4px 0; color: #6b7280;">Monthly pledge</td><td style="padding: 4px 0; font-weight: 600;">${monthly}</td></tr>
    <tr><td style="padding: 4px 16px 4px 0; color: #6b7280;">Pledge over</td><td style="padding: 4px 0; font-weight: 600;">${args.months} months</td></tr>
    <tr><td style="padding: 4px 16px 4px 0; color: #6b7280;">Total pledge</td><td style="padding: 4px 0; font-weight: 600;">${total}</td></tr>
  </table>
  <p style="color: #6b7280; font-size: 14px;">A pledge is a commitment of intent, not a payment. If you would like to give now, you can do so on the <a href="${siteUrl()}/giving">Giving page</a>.</p>
  <p>You can see how the campaign is progressing at <a href="${url}">our pledge page</a>.</p>
  <p style="margin-top: 32px;">With gratitude,<br/>The NBCFC team</p>
</div>`;
  const text = [
    `Thank you, ${args.firstName}.`,
    ``,
    `Your pledge towards the new NBCFC campus:`,
    ...(args.projectName ? [`Project: ${args.projectName}`] : []),
    `Monthly: ${monthly} for ${args.months} months`,
    `Total:   ${total}`,
    ``,
    `A pledge is a commitment of intent, not a payment. To give now, visit ${siteUrl()}/giving`,
    `Campaign progress: ${url}`,
    ``,
    `With gratitude,`,
    `The NBCFC team`,
  ].join('\n');

  try {
    await sendEmail({ to: args.email, subject, html, text });
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String((err as Error)?.message ?? err) };
  }
}

type NotifyOfficeArgs = {
  firstName: string;
  surname: string;
  email: string;
  monthlyCents: number;
  totalCents: number;
  months: number;
  projectName?: string | null;
};

export async function sendOfficeNotificationEmail(args: NotifyOfficeArgs): Promise<{ ok: boolean; error?: string; skipped?: boolean }> {
  const office = process.env.OFFICE_EMAIL?.trim();
  if (!office) {
    console.warn('[pledge] OFFICE_EMAIL not set — office notification skipped');
    return { ok: false, skipped: true, error: 'OFFICE_EMAIL not set' };
  }
  const monthly = formatRand(args.monthlyCents);
  const total = formatRand(args.totalCents);
  const projectRow = args.projectName
    ? `<tr><td style="padding: 4px 12px 4px 0; color: #6b7280;">Project</td><td>${args.projectName}</td></tr>`
    : '';
  const subject = `New pledge: ${args.firstName} ${args.surname} — ${total}`;
  const html = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <h2 style="font-family: 'Montserrat', sans-serif; margin: 0 0 12px 0;">New Building Pledge</h2>
  <table cellpadding="0" cellspacing="0" style="border-collapse: collapse; margin: 12px 0;">
    <tr><td style="padding: 4px 12px 4px 0; color: #6b7280;">Name</td><td>${args.firstName} ${args.surname}</td></tr>
    <tr><td style="padding: 4px 12px 4px 0; color: #6b7280;">Email</td><td><a href="mailto:${args.email}">${args.email}</a></td></tr>
    ${projectRow}
    <tr><td style="padding: 4px 12px 4px 0; color: #6b7280;">Monthly</td><td style="font-variant-numeric: tabular-nums;">${monthly}</td></tr>
    <tr><td style="padding: 4px 12px 4px 0; color: #6b7280;">Months</td><td style="font-variant-numeric: tabular-nums;">${args.months}</td></tr>
    <tr><td style="padding: 4px 12px 4px 0; color: #6b7280;">Total</td><td style="font-variant-numeric: tabular-nums; font-weight: 600;">${total}</td></tr>
  </table>
</div>`;

  try {
    await sendEmail({
      to: office,
      subject,
      html,
      text:
        `New Building Pledge\nName: ${args.firstName} ${args.surname}\nEmail: ${args.email}` +
        (args.projectName ? `\nProject: ${args.projectName}` : '\nProject: not named') +
        `\nMonthly: ${monthly}\nMonths: ${args.months}\nTotal: ${total}`,
    });
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String((err as Error)?.message ?? err) };
  }
}
