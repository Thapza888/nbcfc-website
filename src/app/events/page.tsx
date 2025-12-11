// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Events from '../../pages/Events/Events';

export const metadata: Metadata = {
  title: 'Events • NBCFC',
  description: 'Discover upcoming NBCFC events and ways to connect.',
};

export default function EventsPage() {
  return <Events />;
}
