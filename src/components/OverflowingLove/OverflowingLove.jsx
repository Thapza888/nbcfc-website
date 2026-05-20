'use client';

import React from 'react';
import Image from 'next/image';
import './OverflowingLove.css';

const THEME_ART_URL =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1200/v1778495091/Copilot_20260511_122355_wigsmw.png';

function OverflowingLove() {
  return (
    <section className="overflowing-love" aria-label="2026 Overflowing Love theme">
      <div className="series-card">
        <div className="series-card__image-wrapper">
          <Image
            src={THEME_ART_URL}
            alt="2026 – Year of love overflowing — 1 Thessalonians 3:12"
            className="series-card__image"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            loading="lazy"
            unoptimized
            style={{ objectPosition: 'center center' }}
          />
        </div>
      </div>
    </section>
  );
}

export default OverflowingLove;
