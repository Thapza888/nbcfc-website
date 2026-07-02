'use client';

import Link from 'next/link';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { HERO_IMAGE, YOUTH_IMAGE_SIZES } from './constants';
import YouthFillImage from './YouthFillImage';

export default function YouthHero() {
  return (
    <header className="youth-418__hero">
      <div id="youth-hero-parallax" className="youth-418__hero-media">
        <YouthFillImage
          src={HERO_IMAGE}
          alt="418 Youth — smiling students at NBCFC"
          priority
          sizes={YOUTH_IMAGE_SIZES.hero}
          quality={95}
          objectPosition="center 30%"
        />
      </div>

      <div className="youth-418__hero-content">
        <div className="youth-418__hero-badge reveal-up">
          <span className="youth-418__hero-badge-dot" aria-hidden="true" />
          Ages 12–21 • NBCFC Next Gen
        </div>

        <h1 className="youth-418__hero-title reveal-up" style={{ transitionDelay: '100ms' }}>
          WE ARE <br />
          <span className="youth-418__text-outline">418 YOUTH</span>
        </h1>

        <div className="youth-418__hero-meta reveal-up" style={{ transitionDelay: '200ms' }}>
          <span className="youth-418__hero-meta-item">
            <Calendar aria-hidden="true" />
            Fridays
          </span>
          <span className="youth-418__hero-meta-item">
            <Clock aria-hidden="true" />
            7:00 PM
          </span>
          <span className="youth-418__hero-meta-item">
            <MapPin aria-hidden="true" />
            NBCFC
          </span>
        </div>

        <div className="youth-418__hero-cta reveal-up" style={{ transitionDelay: '300ms' }}>
          <Link href="/visit" className="youth-418__btn">
            Plan a Visit
          </Link>
        </div>
      </div>
    </header>
  );
}
