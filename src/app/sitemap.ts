// Programmer by Thapza
import type { MetadataRoute } from 'next';
import { getCuratedSermons } from '../lib/sermon-catalogue';

const SITE_URL = 'https://www.nbcfc.co.za';

const ROUTES = [
  '/',
  '/about',
  '/about/pastors',
  '/about/story',
  '/visit',
  '/new-believers',
  '/next-steps',
  '/baptism',
  '/growth-track',
  '/small-groups',
  '/groups',
  '/serving',
  '/events',
  '/sermons',
  '/streaming',
  '/giving',
  '/new-building-project',
  '/kids',
  '/youth',
  '/worship',
  '/locations',
  '/contact',
  '/resources',
  '/statement-of-faith',
  '/privacy-policy',
  '/disclaimer',
  '/supernatural-bible-institute',
  '/nbcfc-cares',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = ROUTES.map((path) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified,
  }));

  // Curated ids only, newest-first (DESIGN.md §12.1). Feed-only ids have no
  // detail page, so they are never listed here.
  const sermons = getCuratedSermons().map((sermon) => ({
    url: `${SITE_URL}/sermons/${sermon.id}`,
    lastModified,
  }));

  return [...pages, ...sermons];
}
