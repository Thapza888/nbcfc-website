// Programmer by Thapza
// The Key to a Victorious Life — Series landing page

import React from 'react';
import { Metadata } from 'next';
import SeriesLanding from '../../../../pages/Resources/SeriesLanding';

export const metadata: Metadata = {
  title: 'The Key to a Victorious Life | NBCFC Series',
  description:
    'Discover how to live from the victory Jesus purchased for you — sermon notes, discussion guides, and the full series from NBCFC.',
};

export default function SeriesLandingPage() {
  return <SeriesLanding />;
}