// /admin — redirects authenticated users to the ledger, others to /admin/login.

import { redirect } from 'next/navigation';
import { readAdminSession } from '../../lib/pledge/session';

export const dynamic = 'force-dynamic';

export default async function AdminIndex() {
  const session = await readAdminSession();
  if (session) redirect('/admin/pledge');
  redirect('/admin/login');
}
