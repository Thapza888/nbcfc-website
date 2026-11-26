'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './WhatsHappening.css';

/**
 * The homepage's events slot: the single next event, with its date, under the
 * invitation copy.
 *
 * One event, not a list. The section is a door to /events, and the nearest
 * event is the only one that answers "what is on". Three rows made the block
 * the height of a section in its own right and pushed the sermon further down
 * the page.
 *
 * The event is chosen in src/app/page.tsx on the server and arrives as one
 * trimmed record, so this component never imports the events dataset.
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
  const next = upcoming[0];

  return (
    <section className="whats-happening" aria-labelledby="whats-happening-heading">
      <div className="wh__inner">
        <span className="wh__eyebrow">Life at NBCFC</span>

        <h2 id="whats-happening-heading" className="wh__title">
          There&rsquo;s always something{' '}
          <span className="wh__accent">happening</span> at NBCFC.
        </h2>

        <p className="wh__lede">
          Come and see: Sunday services, youth nights, kids ministry, small groups and conferences.
        </p>

        {next && (
          <Link
            href={next.href}
            className="wh__next"
            {...(next.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <span className="wh__date">
              <span className="wh__day">{next.day}</span>
              <span className="wh__month">{next.month}</span>
            </span>

            <span className="wh__text">
              <span className="wh__name">{next.name}</span>
              <span className="wh__meta">
                {next.dateLabel}
                {next.time ? ` · ${next.time}` : ''}
              </span>
            </span>

            <ArrowRight className="wh__arrow" aria-hidden="true" />
          </Link>
        )}

        <Link href="/events" className="wh__cta">
          <span>See what&rsquo;s on</span>
          <ArrowRight className="wh__cta-icon" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default WhatsHappening;
