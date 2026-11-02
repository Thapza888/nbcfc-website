// /admin/login — magic-link request form.
//
// Renders a single email input. The reason= query string parameter carries
// any failure mode from the callback redirect so we can show context without
// ever revealing whether the email was valid.

import React from 'react';
import LoginForm from '../../../components/Pledge/LoginForm';
import { adminEmailAllowList } from '../../../lib/pledge/magicLink';
import { readAdminSession } from '../../../lib/pledge/session';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

type Search = { searchParams: Promise<{ reason?: string }> };

const REASONS: Record<string, string> = {
  expired: 'That sign-in link has expired. Please request a new one.',
  reused: 'That sign-in link has already been used. Please request a new one.',
  invalid: 'That sign-in link is invalid. Please request a new one.',
  unauthorised: 'That sign-in link is not authorised for admin. Please contact your office admin.',
  unconfigured: 'Admin login is not yet configured on this server. The site administrator must set ADMIN_EMAILS and SESSION_SECRET in the environment.',
  missing: 'A sign-in link is required.',
};

export default async function AdminLogin({ searchParams }: Search) {
  const awaiting = await searchParams;
  if (await readAdminSession()) redirect('/admin/pledge');

  const allowed = adminEmailAllowList();
  const configured = allowed.size > 0 && !!process.env.SESSION_SECRET;

  let initialReason: string | null = null;
  if (awaiting.reason) {
    initialReason = REASONS[awaiting.reason] ?? REASONS.invalid;
  }

  return (
    <LoginForm
      configured={configured}
      initialMessage={initialReason}
    />
  );
}
