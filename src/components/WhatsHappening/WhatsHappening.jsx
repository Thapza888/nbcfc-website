'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './WhatsHappening.css';

/**
 * The homepage's events slot: the next three events, with their dates, beside
 * the invitation copy.
 *
 * The events themselves are chosen in src/app/page.tsx on the server and arrive
 * as props, so this component never imports the events dataset. Three records
 * cross the boundary instead of 49 KB of module.
 *
 * No entrance animation: the content is the point, and anything that starts at
 * opacity 0 delays the largest paint.
 */
/**
 * @param {{
 *   upcoming?: Array<{
 *     id: string, name: string, day: string, month: string,
 *     dateLabel: string, time: string, href: string, external: boolean
 *   }>
 * }} props
 */
function WhatsHappening({ upcoming = [] }) {
  return (
    <section className="whats-happening" aria-labelledby="whats-happening-heading">
      <div className="wh__inner">
        <div className="wh__grid">
          <div className="wh__head">
            <span className="wh__eyebrow">Life at NBCFC</span>

            <h2 id="whats-happening-heading" className="wh__title">
              There&rsquo;s always something{' '}
              <span className="wh__accent">happening</span> at NBCFC.
            </h2>

            <p className="wh__lede">
              Come and see: Sunday services, youth nights, kids ministry, small groups and conferences.
            </p>

            <Link href="/events" className="wh__cta">
              <span>See what&rsquo;s on</span>
              <ArrowRight className="wh__cta-icon" aria-hidden="true" />
            </Link>
          </div>

          {upcoming.length > 0 && (
            <ol className="wh__list">
              {upcoming.map((ev) => (
                <li key={ev.id} className="wh__item">
                  <Link
                    href={ev.href}
                    className="wh__row"
                    {...(ev.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <span className="wh__date">
                      <span className="wh__day">{ev.day}</span>
                      <span className="wh__month">{ev.month}</span>
                    </span>
                    <span className="wh__text">
                      <span className="wh__name">{ev.name}</span>
                      <span className="wh__meta">
                        {ev.dateLabel}
                        {ev.time ? ` · ${ev.time}` : ''}
                      </span>
                    </span>
                    <ArrowRight className="wh__arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}

export default WhatsHappening;
