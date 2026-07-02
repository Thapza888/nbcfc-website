// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Events from '../../pages/Events/Events';
import { getUpcomingEventSchemas, serializeJsonLd, toJsonLdGraph } from '../lib/structured-data';

export const metadata: Metadata = {
  title: 'Events • NBCFC',
  description: 'Discover upcoming NBCFC events and ways to connect.',
};

export default function EventsPage() {
  const eventSchemas = getUpcomingEventSchemas();
  const jsonLd = eventSchemas.length > 0 ? toJsonLdGraph(eventSchemas) : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      ) : null}
      <Events />
    </>
  );
}
