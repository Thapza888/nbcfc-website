// Programmer by Thapza
// NBCFC EPIC Sermons Page — archive + addressable detail (DESIGN.md §12)

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../components/Animations/Animations';
import { Calendar, ExternalLink, Youtube } from 'lucide-react';
import {
  getCuratedSermons,
  mergeFeed,
  speakersOf,
  yearsOf,
  filterSermons,
  PAGE_SIZE,
} from '../../lib/sermon-catalogue';
import SermonCard from './SermonCard';
import './Sermons.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const STATIC_SERMONS = getCuratedSermons();

/* ─── main component ─── */
function Sermons() {
  const [videos, setVideos] = useState(STATIC_SERMONS);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        let sourceVideos = [];

        // Prefer RSS for stable published dates and channel ordering.
        const rssRes = await fetch('/api/youtube?action=latest&source=rss&maxResults=24', { cache: 'no-store' });
        const rssData = await rssRes.json();
        if (Array.isArray(rssData?.videos) && rssData.videos.length) {
          sourceVideos = rssData.videos;
        }

        if (sourceVideos.length === 0) {
          const latestRes = await fetch('/api/youtube?action=latest&maxResults=24', { cache: 'no-store' });
          const latestData = await latestRes.json();
          if (Array.isArray(latestData?.videos) && latestData.videos.length) {
            sourceVideos = latestData.videos;
          }
        }

        if (cancelled || sourceVideos.length === 0) return;

        // Prepend-only. The curated catalogue is never replaced, re-dated or
        // dropped; feed items carry no duration and no verified speaker, so
        // they stay external and keep their own date (DESIGN.md §12.1).
        setVideos((current) => mergeFeed(current, sourceVideos));
      } catch (_) {
        // The curated list stays on screen. There is no empty state to fall into.
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="sermons">

      {/* ══════════════ HERO ══════════════ */}
      <section className="sermons__hero" aria-label="Sermons hero">
        <div className="sermons__hero-bg">
          <Image
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1771505821/608538939_1257790976373632_2075495197447707153_n_useuty.jpg"
            alt=""
            className="sermons__hero-bg-img"
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className="sermons__hero-glow" aria-hidden="true" />
        <div className="sermons__hero-glow sermons__hero-glow--right" aria-hidden="true" />

        <motion.div
          className="sermons__hero-body"
          initial={reduceMotion ? false : heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <div className="sermons__hero-text">
            <h1 className="sermons__hero-title">
              Powerful Teaching
              <span className="sermons__hero-title-accent"> Every Week</span>
            </h1>

            <p className="sermons__hero-subtitle">
              Discover messages that will transform your life, deepen your faith,
              and activate the supernatural power of God in you from our Sunday services.
            </p>
          </div>

          <div className="sermons__hero-stats" aria-label="Sermon statistics">
            <div className="sermons__hero-stat">
              <span className="sermons__hero-stat-number">{videos.length}</span>
              <span className="sermons__hero-stat-label">Sermons</span>
            </div>
            <div className="sermons__hero-stat">
              <span className="sermons__hero-stat-number">Weekly</span>
              <span className="sermons__hero-stat-label">New Content</span>
            </div>
          </div>
        </motion.div>

        <div className="sermons__hero-scroll" aria-hidden="true">
          <span>Scroll</span>
          <span className="sermons__hero-scroll-bar" />
        </div>
      </section>

      {/* ══════════════ SERMON ARCHIVE ══════════════ */}
      <motion.section
        id="latest-sermons"
        className="sermons__youtube-section"
        variants={staggerContainer} initial="initial" animate="animate"
        aria-labelledby="latest-sermons-title"
      >
        <div className="sermons__container">
          <div className="sermons__section-head">
            <h2 id="latest-sermons-title" className="sermons__section-title">Sermon Archive</h2>
            <p className="sermons__section-subtitle">Every message we have published, in one place.</p>
          </div>

          <SermonArchive videos={videos} reduceMotion={Boolean(reduceMotion)} />
        </div>
      </motion.section>

      {/* ══════════════ CTA ══════════════ */}
      <motion.section
        className="sermons__cta"
        variants={fadeInUp} initial="initial" animate="animate"
        aria-labelledby="cta-title"
      >
        <div className="sermons__container">
          <div className="sermons__cta-content">
            <p className="sermons__cta-label">We&rsquo;d Love to See You</p>
            <h3 id="cta-title" className="sermons__cta-title">Join Us This Sunday</h3>
            <p className="sermons__cta-desc">
              Experience powerful teaching and worship in person. There&rsquo;s always room for you at NBCFC.
            </p>
            <div className="sermons__cta-actions">
              <Link href="/about#visit-us" className="sermons__cta-btn sermons__cta-btn--white">
                <Calendar className="sermons__cta-btn-icon" aria-hidden="true" />
                Service Times
              </Link>
              <Link href="/about#visit-us" className="sermons__cta-btn sermons__cta-btn--outline">
                <ExternalLink className="sermons__cta-btn-icon" aria-hidden="true" />
                Find Us
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

/* ─────────────────────────────────────
   ARCHIVE — toolbar, count, grid, load more
───────────────────────────────────── */
function SermonArchive({ videos, reduceMotion }) {
  const [query, setQuery] = useState('');
  const [speaker, setSpeaker] = useState('');
  const [year, setYear] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const speakers = useMemo(() => speakersOf(videos), [videos]);
  const years = useMemo(() => yearsOf(videos), [videos]);
  const hasFilters = Boolean(query.trim() || speaker || year);

  const filtered = useMemo(
    () => filterSermons(videos, { query, speaker, year }),
    [videos, query, speaker, year],
  );

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, speaker, year]);

  const visibleList = filtered.slice(0, visible);
  const remaining = filtered.length - visibleList.length;
  const countLabel = filtered.length === 0
    ? 'No sermons match those filters'
    : hasFilters
      ? `${filtered.length} of ${videos.length} sermons`
      : `${videos.length} sermons`;

  const clearFilters = () => {
    setQuery('');
    setSpeaker('');
    setYear('');
  };

  return (
    <>
      <div className="sermons__toolbar" role="search">
        <div className="sermons__field sermons__field--search">
          <label className="sermons__sr-only" htmlFor="sermon-search">Search sermons</label>
          <input
            id="sermon-search"
            className="sermons__search-input"
            type="search"
            placeholder="Search sermons"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {speakers.length > 0 ? (
          <div className="sermons__field sermons__field--speaker">
            <label className="sermons__sr-only" htmlFor="sermon-speaker">Filter by speaker</label>
            <select
              id="sermon-speaker"
              className="sermons__select"
              value={speaker}
              onChange={(event) => setSpeaker(event.target.value)}
            >
              <option value="">All speakers</option>
              {speakers.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
        ) : null}

        {years.length > 1 ? (
          <div className="sermons__field sermons__field--year">
            <label className="sermons__sr-only" htmlFor="sermon-year">Filter by year</label>
            <select
              id="sermon-year"
              className="sermons__select"
              value={year}
              onChange={(event) => setYear(event.target.value)}
            >
              <option value="">All years</option>
              {years.map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </div>
        ) : null}

        {hasFilters ? (
          <button type="button" className="sermons__clear" onClick={clearFilters}>
            Clear filters
          </button>
        ) : null}
      </div>

      <p className="sermons__result-count" role="status" aria-live="polite" aria-atomic="true">
        {countLabel}
      </p>

      {filtered.length === 0 ? (
        <div className="sermons__empty">
          <p>No sermons match those filters.</p>
          <button type="button" className="sermons__clear" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="sermons__grid">
          {visibleList.map((sermon, index) => (
            <SermonCard
              key={sermon.id}
              sermon={sermon}
              index={index}
              reducedMotion={reduceMotion}
            />
          ))}
        </div>
      )}

      {remaining > 0 ? (
        <div className="sermons__load-more-row">
          <button
            type="button"
            className="sermons__load-more"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
          >
            {`Load ${Math.min(PAGE_SIZE, remaining)} more`}
          </button>
        </div>
      ) : null}

      <div className="sermons__load-more-row">
        <a
          href="https://www.youtube.com/@NBCFConline"
          target="_blank" rel="noopener noreferrer"
          className="sermons__yt-link"
        >
          <Youtube className="sermons__yt-link-icon" aria-hidden="true" />
          View All on YouTube
        </a>
      </div>
    </>
  );
}

export default Sermons;
