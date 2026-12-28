// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Home from '../views/Home/Home';
import VisionPopup from '../components/Pledge/VisionPopup';
import NyePopup from '../components/Pledge/NyePopup';
import { events } from '../data/events';

// The Vision 27 pop-up is paused for now — the component and its styles stay
// in the repo, just not mounted. Set this back to true to re-enable it.
const VISION_POPUP_ENABLED = false;

const HOME_TITLE = 'New Beginnings Christian Family Church | Boksburg';
const HOME_DESCRIPTION =
  'A life-giving church in Boksburg, South Africa. Join us Sundays at 8:30 AM, 10:30 AM and 5:00 PM for worship, teaching and community — or watch online.';

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'New Beginnings Christian Family Church',
    locale: 'en_ZA',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'New Beginnings Christian Family Church, Boksburg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/og-default.jpg'],
  },
};

// The next three events are chosen here, on the server. The homepage never
// ships src/data/events.js (49 KB) to the browser — only these three trimmed
// records cross into the client component as props.
//
// `revalidate` keeps the list honest without a deploy: the page is rebuilt at
// most once an hour, so an event that has passed stops appearing.

export const revalidate = 3600;

const MONTHS_SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function parseDay(iso?: string | null): Date | null {
  if (typeof iso !== 'string') return null;
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  date.setHours(0, 0, 0, 0);
  return Number.isNaN(date.getTime()) ? null : date;
}

function upcomingForHome(limit = 1) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return [...events]
    .filter((ev) => {
      if (ev?.hidden) return false;
      const end = parseDay(ev?.endDate || ev?.date);
      return end !== null && end >= today;
    })
    .sort((a, b) => (parseDay(a.date)?.getTime() ?? 0) - (parseDay(b.date)?.getTime() ?? 0))
    .slice(0, limit)
    .map((ev) => {
      const start = parseDay(ev.date);
      if (!start) return null;
      return {
        id: ev.id,
        name: ev.name,
        day: String(start.getDate()).padStart(2, '0'),
        month: MONTHS_SHORT[start.getMonth()],
        dateLabel: `${WEEKDAYS_LONG[start.getDay()]} ${start.getDate()} ${start.toLocaleString('en-ZA', { month: 'long' })} ${start.getFullYear()}`,
        time: ev.timeShort || ev.time || '',
        href: ev.registerUrl || ev.linkHref || `/events/${ev.id}`,
        external: Boolean(ev.registerUrl),
      };
    })
    .filter(Boolean) as Array<{ id: string; name: string; day: string; month: string; dateLabel: string; time: string; href: string; external: boolean }>;
}

export default function Page() {
  return (
    <>
      <Home upcomingEvents={upcomingForHome()} />
      {/* Vision 27 pop-up — paused for now. The component and its styles are
          kept in the repo; flip VISION_POPUP_ENABLED back to true to bring it
          back. Mounted here, on the homepage route, and nowhere else — a
          layout mount would put it on every page in the site. */}
      {VISION_POPUP_ENABLED && <VisionPopup />}
      {/* NYE26 sign-up pop-up — same timing as the Vision 27 pop-up. */}
      <NyePopup />
    </>
  );
}
