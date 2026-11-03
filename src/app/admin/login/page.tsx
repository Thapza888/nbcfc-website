// /admin/login — email + password sign in.
//
// Replaces the magic-link request form. There is no callback route any more and
// no failure-reason query string to render: a wrong credential is reported by
// the form itself, in the same words for every cause.

import React from 'react';
import type { Metadata } from 'next';
import LoginForm from '../../../components/Pledge/LoginForm';
import { isAdminAuthConfigured } from '../../../lib/pledge/adminAuth';
import { readAdminSession } from '../../../lib/pledge/session';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

// Never let a sign-in page into an index.
export const metadata: Metadata = {
  title: 'Admin sign in • NBCFC',
  robots: { index: false, follow: false },
};

export default async function AdminLogin() {
  if (await readAdminSession()) redirect('/admin/pledge');

  return <LoginForm configured={isAdminAuthConfigured()} initialMessage={null} />;
}
