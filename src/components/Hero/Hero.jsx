'use client';

import React, { useState, useEffect, useRef, memo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import './Hero.css';
import { CHRISTMAS_HERO, HERO_VIDEO_SRC } from './heroVariant';

const YOUTUBE_LIVE_URL = 'https://www.youtube.com/@NBCFConline/live';
const FORCE_LIVE_FOR_TESTING = process.env.NEXT_PUBLIC_HAS_LIVE_SERVICE === 'true';

const CHRISTMAS_ART_DIR = '/images/hero-christmas';

/* Art direction, not resize: a 4:5 crop for the desktop frame and a taller
   crop with a synthesised ground for mobile. All sizes within a branch share
   one ratio, so srcset selection can never change the rendered box. */
const DESK_WIDTHS = [860, 1080, 1620];
const MOB_WIDTHS = [750, 1080, 1620];

/* The desktop slot is one fixed poster at every width ≥ 1024 (DESIGN.md §10.4):
   height min(780px, 88vh − 106px − 2 × pad), width 0.8 × that, capped at 624px.
   Stated as the same expression CSS uses — including the pad term, which is what
   separates this from 0.8 × (88vh − 106). Dropping it declares 46px too much at
   900 tall, which on DPR 2 crosses the 1080/1620 boundary and costs 133KB on the
   LCP image. An engine that cannot parse the expression falls back to 100vw and
   over-selects, which is the safe direction. */
const DESK_SIZES =
  'min(624px, calc(70.4vh - 84.8px - 1.6 * clamp(20px, 3.2vh, 40px)))';

const artSrcSet = (prefix, widths, ext) =>
  widths.map((w) => `${CHRISTMAS_ART_DIR}/${prefix}-${w}.${ext} ${w}w`).join(', ');

// Simplified animation variants for better performance
const heroContentVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

// Memoized Hero Video Component
const HeroVideo = memo(function HeroVideo({ onError, shouldLoadVideo }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Medium-speed playback (not too fast, not too slow)
    // Adjust this value if you want the loop to feel faster/slower.
    videoEl.playbackRate = 0.85;

    const handleLoadedMetadata = () => {
      videoEl.playbackRate = 0.85;
    };

    videoEl.addEventListener('loadedmetadata', handleLoadedMetadata);
    return () => videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
  }, [shouldLoadVideo]);

  return (
    <AnimatePresence>
      {shouldLoadVideo && (
        <motion.div
          className="hero__video-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'block' }}
        >
          <video
            ref={videoRef}
            className="hero__video"
            src={HERO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/hero-poster.jpg"
            onError={onError}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
});

// Memoized Live Button
// A plain <a>, not a motion.a: Framer writes an inline transform, which overrode
// the stylesheet's hover lift and gave this button a scale while the primary CTA
// beside it translated. One motion language per row — the CSS owns it.
const LiveButton = memo(function LiveButton() {
  return (
    <a
      href={YOUTUBE_LIVE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="hero__live-button"
      aria-label="Watch NBCFC Sunday Celebration live on YouTube"
    >
      LIVE NOW
    </a>
  );
});

/**
 * Seasonal Christmas hero.
 *
 * The display headline is set in `WelcomeChristmas`, a face that lives inside the
 * PSD and cannot be served as a webfont — so the headline ships as baked pixels
 * and the visually-hidden <h1> keeps a real heading on the page. The artwork is
 * `alt=""` because every word of it is present as text here.
 */
const ChristmasHero = memo(function ChristmasHero({ isLive, sectionRef }) {
  return (
    <section className="hero hero--christmas" ref={sectionRef} aria-labelledby="hero-heading">
      <h1 id="hero-heading" className="visually-hidden">Christmas at NBCFC</h1>
      <p className="visually-hidden">“He will be called” Isaiah 9:6</p>

      <picture className="hero__art-picture">
        <source
          type="image/avif"
          media="(min-width: 1024px)"
          srcSet={artSrcSet('desk', DESK_WIDTHS, 'avif')}
          sizes={DESK_SIZES}
        />
        <source
          type="image/webp"
          media="(min-width: 1024px)"
          srcSet={artSrcSet('desk', DESK_WIDTHS, 'webp')}
          sizes={DESK_SIZES}
        />
        <source
          type="image/jpeg"
          media="(min-width: 1024px)"
          srcSet={artSrcSet('desk', DESK_WIDTHS, 'jpg')}
          sizes={DESK_SIZES}
        />
        <source
          type="image/avif"
          srcSet={artSrcSet('mob', MOB_WIDTHS, 'avif')}
          sizes="100vw"
        />
        <source
          type="image/webp"
          srcSet={artSrcSet('mob', MOB_WIDTHS, 'webp')}
          sizes="100vw"
        />
        <source
          type="image/jpeg"
          srcSet={artSrcSet('mob', MOB_WIDTHS, 'jpg')}
          sizes="100vw"
        />
        <img
          className="hero__art"
          src={`${CHRISTMAS_ART_DIR}/mob-1080.jpg`}
          alt=""
          width={1080}
          height={1650}
          fetchPriority="high"
          decoding="async"
        />
      </picture>

      <div className="hero__copy">
        <div className="hero__buttons">
          {isLive && <LiveButton />}
          <Link href="#latest-message" className="hero__button hero__button--primary">
            Watch Latest Message
          </Link>
        </div>
      </div>
    </section>
  );
});

function Hero() {
  const [isLive, setIsLive] = useState(FORCE_LIVE_FOR_TESTING);
  const [isInView, setIsInView] = useState(false);
  const [allowVideo, setAllowVideo] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (CHRISTMAS_HERO) return;
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = navigator.connection && navigator.connection.saveData;
    setAllowVideo(!mediaQuery.matches && !saveData);
  }, []);

  useEffect(() => {
    if (CHRISTMAS_HERO) return;
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setIsInView(true);
      },
      { root: null, threshold: 0.15 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (FORCE_LIVE_FOR_TESTING) return;

    const controller = new AbortController();

    fetch('/api/youtube?action=live', {
      cache: 'no-store',
      signal: controller.signal
    })
      .then((res) => res.json())
      .then((data) => setIsLive(!!data?.isLive))
      .catch(() => setIsLive(false));

    return () => controller.abort();
  }, []);

  const handleVideoError = () => {
    setVideoFailed(true);
  };

  if (CHRISTMAS_HERO) {
    return <ChristmasHero isLive={isLive} sectionRef={sectionRef} />;
  }

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero__background">
        <HeroVideo onError={handleVideoError} shouldLoadVideo={isInView && allowVideo} />
        {videoFailed && <div className="hero__fallback" />}
      </div>

      <motion.div
        className="hero__content"
        initial={heroContentVariants.initial}
        animate={heroContentVariants.animate}
        transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
      >
        <div className="hero__text">
          <h1 className="hero__title">Welcome to NBCFC</h1>
          <span className="hero__eyebrow">
            We’re so glad you’re here
          </span>
        </div>

        <div className="hero__buttons">
          {isLive && <LiveButton />}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <Link href="#latest-message" className="hero__button hero__button--primary">
              Watch Latest Message
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
