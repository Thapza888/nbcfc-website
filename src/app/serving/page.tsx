// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Serving from '../../pages/Serving/Serving';

export const metadata: Metadata = {
  title: 'Serve at NBCFC | New Beginnings Christian Family Church',
  description:
    'Find your place on a team at New Beginnings Christian Family Church in Boksburg. Discover serving opportunities in worship, kids, youth, hospitality, media and outreach.',
  alternates: { canonical: '/serving' },
};

export default function ServingPage() {
  return <Serving />;
}
