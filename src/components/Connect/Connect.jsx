'use client';

import React from 'react';
import Image from 'next/image';
import './Connect.css';

function Connect() {
  return (
    <section className="connect" aria-label="Who Is This Man series">
      <div className="series-card">
        <div className="series-card__image-wrapper">
          <Image
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1774940219/WhatsApp_Image_2026-03-30_at_14.30.57_ci0dv0.jpg"
            alt="2026 New Series artwork"
            className="series-card__image"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            loading="lazy"
          />
          {/* Overlay removed as requested */}
        </div>
      </div>
    </section>
  );
}

export default Connect;
