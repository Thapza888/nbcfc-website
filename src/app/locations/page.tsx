// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Locations from '../../pages/Locations/Locations';

export const metadata: Metadata = {
  title: 'Locations & Directions | New Beginnings Christian Family Church',
  description:
    'NBCFC meets at 5 Huckleberry Road, Freeway Park, Boksburg 1459. Sundays 8:30 AM, 10:30 AM & 5:00 PM. Get directions, map coordinates and service times.',
  keywords:
    'NBCFC locations, Boksburg church, 5 Huckleberry Road, Freeway Park, church directions, Boksburg 1459, service times, Sunday services, map, campus',
  openGraph: {
    title: 'Locations & Directions | New Beginnings Christian Family Church',
    description:
      '5 Huckleberry Road, Freeway Park, Boksburg 1459. Sundays 8:30 AM, 10:30 AM & 5:00 PM.',
    type: 'website',
  },
};

export default function LocationsPage() {
  return <Locations />;
}
