// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Visit from '../../views/Visit/Visit';

export const metadata: Metadata = {
  title: 'Plan Your Visit | New Beginnings Christian Family Church',
  description: 'Join us in person or online. Sundays 8:30AM, 10:30AM & 5:00PM. 5 Huckleberry Road, Freeway Park, Boksburg. Get directions and service times.',
  keywords: 'visit, NBCFC, Boksburg, church, service times, directions, online, streaming',
};

export default function VisitPage() {
  return <Visit />;
}
