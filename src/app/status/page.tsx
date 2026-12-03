// /status?key=… — the read-only Website Health Console.
//
// The shareable link. Whoever holds the token (STATUS_VIEW_TOKEN) can watch
// every link resolve; nobody can run an admin action from here. With no token
// configured, or a wrong one, the page is a 404 like any other missing route,
// so its existence is not advertised.

import React from 'react';
import { notFound } from 'next/navigation';
import { isViewConfigured, viewTokenMatches } from '../../lib/status/token';
import StatusConsole from '../../components/Status/StatusConsole';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Website health • NBCFC',
  robots: { index: false, follow: false },
};

export default async function StatusViewPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const params = await searchParams;
  const key = params?.key;

  if (!isViewConfigured() || !viewTokenMatches(key)) notFound();

  return <StatusConsole mode="view" token={key as string} />;
}
