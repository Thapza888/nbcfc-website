'use client';

import React from 'react';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import './Connect.css';

const SUNDAY_SERIES_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779802896/New_Beyond_Conference_FEED_ad_hlw4cj.jpg';

const CONNECT_TICKETS_URL =
  'https://www.quicket.co.za/events/376600-beyond-youth-conference#/';

const CONNECT_IMAGE_ALT = eventFlyerAlt(
  'Beyond Youth Conference',
  'Friday 3 July 2026 — 2pm to 7pm at NBCFC Boksburg. R100 per ticket. Ages 12–21.',
);

function Connect() {
  return (
    <section className="connect" aria-label="Beyond Youth Conference at NBCFC">
      <div className="series-card">
        <a
          href={CONNECT_TICKETS_URL}
          className="series-card__link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Buy tickets for Beyond Youth Conference — Friday 3 July at NBCFC"
        >
          <div className="series-card__image-wrapper">
            <Image
              src={SUNDAY_SERIES_IMAGE}
              alt={CONNECT_IMAGE_ALT}
              className="series-card__image"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              priority
              unoptimized
              style={{ objectPosition: 'center center' }}
            />
          </div>
        </a>
      </div>
    </section>
  );
}

export default Connect;
