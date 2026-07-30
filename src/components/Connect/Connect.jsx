'use client';

import React from 'react';
import Image from 'next/image';
import './Connect.css';

const CONNECT_IMAGE =
  'https://res.cloudinary.com/drto6ifro/image/upload/v1784553053/PHOTO-2026-07-20-14-10-11_d9acch.jpg';
const CONNECT_IMAGE_ALT =
  "Heartbeat Women's Conference — Ps Tyneal van der Westhuizen, Dr Pearl Kupe, and Ps Lillian van der Westhuizen, 28–29 August 2026 at NBCFC";

function Connect() {
  return (
    <section className="connect" aria-label="Heartbeat Conference at NBCFC">
      <div className="series-card">
        <div
          className="series-card__link"
          role="img"
          aria-label="Heartbeat Conference poster"
        >
          <div className="series-card__image-wrapper">
            <Image
              src={CONNECT_IMAGE}
              alt={CONNECT_IMAGE_ALT}
              className="series-card__image"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              priority
              unoptimized
              style={{ objectPosition: 'center center' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Connect;
