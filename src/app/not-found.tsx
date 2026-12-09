// Programmer by Thapza – uses shared NotFound component and responsive NotFound.css
import React from 'react';
import { Metadata } from 'next';
import NotFound from '../views/NotFound/NotFound';

// The 404 was rendering the site-wide default title. This gives it its own, so
// the browser tab and any share of a dead link read "Page Not Found".
export const metadata: Metadata = {
  title: 'Page Not Found | NBCFC',
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return <NotFound />;
}
