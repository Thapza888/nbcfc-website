'use client';

import React from 'react';
import Image from 'next/image';
import './Connect.css';

/** This Sunday series art — optimized CDN delivery. */
const THIS_SUNDAY_SERIES_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,c_limit,w_1600/v1779270545/WhatsApp_Image_2026-05-20_at_10.42.26_1_r7l8za.jpg';

function Connect() {
  return (
    <section className="connect" aria-label="This Sunday at NBCFC — The Helper, Pentecost Sunday">
      <div className="series-card">
        <div className="series-card__image-wrapper">
          <Image
            src={THIS_SUNDAY_SERIES_IMAGE}
            alt="The Helper — Pentecost Sunday at NBCFC, 24 May, services at 8:30 AM, 10:30 AM, and 5:00 PM, 5 Huckleberry Road, Freeway Park, Boksburg"
            className="series-card__image"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            priority
            unoptimized
            style={{ objectPosition: 'center center' }}
          />
          {/* Overlay removed as requested */}
        </div>
      </div>
    </section>
  );
}

export default Connect;
