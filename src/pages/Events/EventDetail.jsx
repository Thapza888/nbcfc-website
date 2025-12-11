 'use client';

import React from 'react';
import { events } from '../../data/events';
import { useAnalytics } from '../../hooks/useAnalytics';

function EventDetail({ params }) {
  const { id } = params || {};
  const ev = events.find((e) => e.id === id);
  useAnalytics(`EventDetail:${id}`);

  if (!ev) {
    return (
      <div className="events">
        <div className="events__container container">
          <h1 className="events__title">Event Not Found</h1>
          <p className="events__content">We couldn't find that event.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="events">
      <div className="events__container container">
        <img src={ev.image} alt={ev.name} className="events__image" loading="eager" />
        <h1 className="events__title">{ev.name}</h1>
        <p className="events__meta">{new Date(ev.date).toLocaleDateString()} • {ev.location}</p>
      </div>
    </div>
  );
}

export default EventDetail;


