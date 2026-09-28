import type { MetadataRoute } from 'next';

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

  return ROUTES.map((path) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified,
  }));
}
