// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Locations from '../../pages/Locations/Locations';

export const metadata: Metadata = {
  title: 'Locations • NBCFC',
  description: 'Find an NBCFC location near you.',
};

export default function LocationsPage() {
  return <Locations />;
}
