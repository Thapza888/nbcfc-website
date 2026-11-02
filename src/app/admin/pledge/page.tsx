// /admin/pledge — operational surface for the new-building campaign.
//
// Server-side guard: if no admin session, redirect to /admin/login. The
// component fetches its own data.

import { redirect } from 'next/navigation';
import { readAdminSession } from '../../../lib/pledge/session';
import AdminPanel from '../../../components/Pledge/AdminPanel';

export const dynamic = 'force-dynamic';

export default async function AdminPledgePage() {
  const session = await readAdminSession();
  if (!session) redirect('/admin/login');
  return <AdminPanel adminEmail={session.email} />;
}
