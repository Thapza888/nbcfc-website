'use client';

import React from 'react';
import Image from 'next/image';
import './OverflowingLove.css';

function OverflowingLove() {
  return (
    <section className="overflowing-love" aria-label="Overflowing Love series">
      <div className="series-card">
        <div className="series-card__image-wrapper">
          <Image
            src="https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/50637130-99f5-44a5-94a7-d8605d5958bf/1+new+Overflowing+Love+2026_Artwork+2.jpg?content-type=image%2Fjpeg"
            alt="Overflowing Love 2026 - The Year Of Love"
            className="series-card__image"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default OverflowingLove;
