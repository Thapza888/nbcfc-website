import React from 'react';
import { Metadata } from 'next';
import PledgePage from '../../views/Pledge/PledgePage';
import { getPublicTotals } from '../../lib/pledge/totals';

export const metadata: Metadata = {
  title: 'Pledge | New Beginnings Christian Family Church',
  description:
    'Pledge towards the new NBCFC campus. Three projects, one target — East Rand Campus Church, Coffee Shop and the Guest Experience Center.',
};

/**
 * Cached, then revalidated — deliberately NOT `force-dynamic`.
 *
 * Serverside-rendering this page per request means a database round trip before
 * a single byte of HTML leaves, and measured on a production build that pushed
 * time-to-first-byte to 1.30s against 0.007s for every cached route on the site.
 * It bought nothing: the page already re-fetches its own totals on mount and
 * every 30s while the tab is visible, so a per-request render was paying 1.3s of
 * LCP to make a figure that is about to be corrected anyway marginally fresher.
 *
 * A minute is the honest staleness budget for a campaign barometer. The first
 * paint still carries real figures — server-rendered, so no R0 flash — and the
 * browser corrects them immediately.
 */
export const revalidate = 60;

export default async function Page() {
  // A database outage must not take the campaign page down with it: the cards
  // and the target figures are static and still worth reading. `initial: null`
  // makes the page start from zero and retry from the browser.
  const initial = await getPublicTotals().catch((err) => {
    console.error('[pledge page] totals unavailable:', err);
    return null;
  });

  return <PledgePage initial={initial} />;
}
