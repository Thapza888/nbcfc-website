'use client';

import React from 'react';
import Link from 'next/link';
import './ServiceTimesStrip.css';

export default function ServiceTimesStrip() {
  return (
    <section className="service-times-strip" aria-label="Service times">
      <div className="service-times-strip__container container">
        <div className="service-times-strip__info">
          <span className="service-times-strip__times">
            Sundays 8:30 AM · 10:30 AM · 5:00 PM
          </span>
          <span className="service-times-strip__divider" aria-hidden="true">|</span>
          <span className="service-times-strip__address">
            5 Huckleberry Road, Freeway Park, Boksburg
          </span>
        </div>
        <Link href="/visit" className="service-times-strip__link">
          Plan your visit
        </Link>
      </div>
    </section>
  );
}
