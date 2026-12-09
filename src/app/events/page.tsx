// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Events from '../../views/Events/Events';
import { getUpcomingEventSchemas, serializeJsonLd, toJsonLdGraph } from '../lib/structured-data';

export const metadata: Metadata = {
  title: 'Upcoming Events | New Beginnings Christian Family Church',
  description: 'Discover upcoming events at New Beginnings Christian Family Church in Boksburg — services, conferences, and ways to connect.',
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
