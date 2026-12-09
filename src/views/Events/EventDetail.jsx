'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { events } from '../../data/events';
import { useAnalytics } from '../../hooks/useAnalytics';
import { eventFlyerAlt } from '../../lib/image-alt';
import './Events.css';

const FALLBACK_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';

function EventDetail() {
  const params = useParams();
  const rawId = params?.id;
  const routeId = typeof rawId === 'string' ? decodeURIComponent(rawId) : '';
  const ev = routeId ? events.find((e) => e.id === routeId || e.slug === routeId) : null;
  useAnalytics(`EventDetail:${routeId || 'unknown'}`);

  if (!ev) {
    return (
      <div className="events events--detail">
        <div className="events__container container">
          <h1 className="events__detail-title">Event not found</h1>
          <p>We couldn&apos;t find that event.</p>
          <Link href="/events" className="events__card-cta">Back to Events</Link>
        </div>
      </div>
    );
  }

  const imageSrc = ev.image || FALLBACK_IMAGE;
  const badgeLabel = ev.badge === 'in-person-online' ? 'In-Person & Online' : 'In-Person';
  const ctaText = ev.ctaText || 'Register';

  /* A finished event keeps its page — the record is worth having — but the
     register button goes with it: ChurchCenter closes sign-up when an event
     ends, so a past event's link 404s. The same date test the /events list
     uses to hide past events is applied here to hide the button. */
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const eventEnd = (() => {
    const d = new Date(ev.endDate || ev.date);
    if (Number.isNaN(d.getTime())) return null;
    d.setHours(0, 0, 0, 0);
    return d;
  })();
  const isPast = eventEnd !== null && eventEnd < startOfToday;

  const handleImageError = (e) => {
    if (e?.target && e.target.src !== FALLBACK_IMAGE) e.target.src = FALLBACK_IMAGE;
  };

  return (
    <div className="events events--detail">
      <div className="events__container container">
        <article className="events__detail">
          <div className="events__detail-media">
            <img
              src={imageSrc}
              alt={eventFlyerAlt(ev.name, ev.description)}
              className="events__detail-image"
              loading="eager"
              onError={handleImageError}
            />
            <span className="events__card-badge events__detail-badge" data-badge={ev.badge}>
              {badgeLabel}
            </span>
          </div>
          <div className="events__detail-main">
            <h1 className="events__detail-title">{ev.name}</h1>
            <p className="events__detail-meta">
              {new Date(ev.date).toLocaleDateString('en-ZA', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
              {ev.time && (
                <>
                  <span className="events__card-meta-sep"> · </span>
                  <span>{ev.time}</span>
                </>
              )}
            </p>
            {ev.location && <p className="events__detail-location">{ev.location}</p>}
            {ev.description && (
              <p className="events__detail-description">{ev.description}</p>
            )}
            <div className="events__detail-actions">
              {ev.registerUrl && !isPast && (
                <a
                  href={ev.registerUrl}
                  className="events__card-cta events__detail-cta"
                  target={ev.registerUrl.startsWith('http') ? '_blank' : undefined}
                  rel={ev.registerUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {ctaText}
                </a>
              )}
              <Link href="/events" className="events__detail-back">
                ← Back to Events
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default EventDetail;
