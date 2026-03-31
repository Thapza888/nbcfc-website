'use client';

import React from 'react';
import Link from 'next/link';
import './ServiceTimesStrip.css';

export default function ServiceTimesStrip() {
  return (
    <section className="service-times-strip" aria-label="Service times">
      <div className="service-times-strip__container container">
        <span className="service-times-strip__times">Sundays 8:30 AM · 10:30 AM · 5:00 PM</span>
        <Link href="/visit" className="service-times-strip__link">
          Plan your visit
        </Link>
      </div>
    </section>
  );
}
