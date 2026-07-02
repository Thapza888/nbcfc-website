import type { MetadataRoute } from 'next';

const SITE_URL = 'https://www.nbcfc.co.za';

const ROUTES = [
  '/',
  '/about',
  '/about/pastors',
  '/about/story',
  '/kids',
  '/youth',
  '/sermons',
  '/events',
  '/small-groups',
  '/growth-track',
  '/new-believers',
  '/supernatural-bible-institute',
  '/worship',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.map((path) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified,
  }));
}
