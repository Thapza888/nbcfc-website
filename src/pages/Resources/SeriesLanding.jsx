// Programmer by Thapza
// The Key to a Victorious Life — Series landing page component

'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import './SeriesLanding.css';

const fadeInUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const SERIES = {
  name: 'The Key to a Victorious Life',
  tag: 'NBCFC Series',
  description:
    'Continue the journey — discover how to live from the victory Jesus purchased for you, with discussion questions for your small group.',
  artwork: 'https://i.ytimg.com/vi/K48TCsAWUT8/maxresdefault.jpg',
  watchUrl: 'https://youtu.be/K48TCsAWUT8',
  pdfPath: '/The%20Key%20to%20a%20Victorious%20Life%20-%20Part%202.pdf',
  part: {
    label: 'Part 2',
    title: 'The Key to a Victorious Life Part 2',
    date: '23 August 2026',
    speaker: 'Pastor Nicky van der Westhuizen',
    duration: 'Watch on YouTube',
  },
};

export default function SeriesLanding() {
  return (
    <div className="series-landing">
      {/* ═══ HERO ═══ */}
      <section className="series-landing__hero" aria-label="Series hero">
        <div className="series-landing__hero-bg" aria-hidden="true" />
        <div className="series-landing__hero-glow" aria-hidden="true" />
        <motion.div
          className="series-landing__hero-body"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
        >
          <span className="series-landing__eyebrow">{SERIES.tag}</span>
          <h1 className="series-landing__title">{SERIES.name}</h1>
          <p className="series-landing__subtitle">{SERIES.description}</p>
        </motion.div>
      </section>

      {/* ═══ LATEST PART — FEATURED ═══ */}
      <section className="series-landing__featured" aria-label="Latest part in the series">
        <div className="series-landing__container">
          <motion.div
            className="series-landing__card"
            initial={fadeInUp.initial}
            whileInView={fadeInUp.animate}
            viewport={{ once: true }}
          >
            <a
              className="series-landing__media"
              href={SERIES.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch The Key to a Victorious Life Part 2 on YouTube"
            >
              <img
                src={SERIES.artwork}
                alt=""
                className="series-landing__media-img"
                width={640}
                height={360}
              />
              <div className="series-landing__media-shade" aria-hidden="true" />
              <div className="series-landing__play" aria-hidden="true">
                <span className="series-landing__play-icon">▶</span>
              </div>
            </a>

            <div className="series-landing__content">
              <div className="series-landing__meta">
                <span className="series-landing__label">{SERIES.part.label}</span>
                <span className="series-landing__date">{SERIES.part.date}</span>
              </div>

              <h2 className="series-landing__part-title">{SERIES.part.title}</h2>
              <p className="series-landing__speaker">{SERIES.part.speaker}</p>

              <div className="series-landing__actions">
                <a
                  href={SERIES.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="series-landing__btn series-landing__btn--primary"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" /><path d="M4 21h16" /></svg>
                  {SERIES.part.duration}
                </a>
                <a
                  href={SERIES.pdfPath}
                  className="series-landing__btn series-landing__btn--outline"
                  download
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  Download discussion guide
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ BACK ═══ */}
      <section className="series-landing__back">
        <div className="series-landing__container">
          <Link href="/resources" className="series-landing__back-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            Back to Resources
          </Link>
        </div>
      </section>
    </div>
  );
}