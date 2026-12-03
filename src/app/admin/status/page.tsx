// /admin/status — the Website Health Console, behind the admin login.
//
// Same session as the campaign ledger and the survey list. Offers the full
// surface: run a fresh sweep, filter, export CSV. Also builds the read-only
// share link (the token is server-only) so the owner can hand management a URL
// that shows the report without the password.

import React from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { readAdminSession } from '../../../lib/pledge/session';
import { isViewConfigured, viewToken } from '../../../lib/status/token';
import StatusConsole from '../../../components/Status/StatusConsole';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Website health • Admin',
  robots: { index: false, follow: false },
};

export default async function StatusAdminPage() {
  const session = await readAdminSession();
  if (!session) redirect('/admin/login');

  // Build the share URL against the host the admin is actually using, so a
  // preview deployment hands out its own link rather than production's.
  const h = await headers();
  const host = h.get('host');
  const proto = h.get('x-forwarded-proto') || 'https';
  const shareUrl =
    isViewConfigured() && host ? `${proto}://${host}/status?key=${viewToken()}` : null;

  return <StatusConsole mode="admin" shareUrl={shareUrl} />;
}
