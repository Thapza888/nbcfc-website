'use client';

import React, { useState, useEffect, useRef, memo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import './Hero.css';

const HERO_VIDEO_SRC = '/hero-timeline.mp4?v=6';

const YOUTUBE_LIVE_URL = 'https://www.youtube.com/@NBCFConline/live';
const FORCE_LIVE_FOR_TESTING = process.env.NEXT_PUBLIC_HAS_LIVE_SERVICE === 'true';

/* Entrance for the hero copy.
   `initial` carries no opacity change. A full-hero overlay that starts at
   opacity 0 is excluded from Largest Contentful Paint while it is transparent,
   and this element covers the hero poster — so keeping it at opacity 1 means the
   copy is painted with the document (visible without JS) and never masks the
   poster underneath it. Note: this was NOT the cause of the missing LCP entries
   on `/` — measured, it made no difference. That was the ministries rail; see
   the note in Ministries.css. Left as-is because it is correct on its own terms. */
const heroContentVariants = {
  initial: { opacity: 1, y: 30 },
  animate: { opacity: 1, y: 0 },
};

/**
 * Hero background video.
 *
 * Fades in only once the decoder actually has a frame (`loadeddata`). Without
 * that gate the video element sits on top of the server-rendered poster and,
 * before its first frame arrives, paints the empty video box over it — the
 * poster would be hidden exactly when it is most needed. For the same reason
 * there is no `poster` attribute here: the real poster is the responsive
 * <picture> beneath this element, and duplicating it here would force a second,
 * non-responsive fetch of the largest still on the page.
 */
const HeroVideo = memo(function HeroVideo({ onError, shouldLoadVideo }) {
  const videoRef = useRef(null);
  const [hasFrame, setHasFrame] = useState(false);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Medium-speed playback (not too fast, not too slow)
    // Adjust this value if you want the loop to feel faster/slower.
    const RATE = 0.85;
    videoEl.playbackRate = RATE;

    const handleLoadedMetadata = () => {
      videoEl.playbackRate = RATE;
    };
    // readyState >= HAVE_CURRENT_DATA means a frame is available to paint.
    const handleFrame = () => setHasFrame(true);

    videoEl.addEventListener('loadedmetadata', handleLoadedMetadata);
    videoEl.addEventListener('loadeddata', handleFrame);
    videoEl.addEventListener('canplay', handleFrame);
    if (videoEl.readyState >= 2) handleFrame();

    return () => {
      videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoEl.removeEventListener('loadeddata', handleFrame);
      videoEl.removeEventListener('canplay', handleFrame);
    };
  }, [shouldLoadVideo]);

  return (
    <AnimatePresence>
      {shouldLoadVideo && (
        <motion.div
          className="hero__video-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasFrame ? 1 : 0 }}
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

function Hero() {
  const [isLive, setIsLive] = useState(FORCE_LIVE_FOR_TESTING);
  const [isInView, setIsInView] = useState(false);
  const [allowVideo, setAllowVideo] = useState(true);
  const [engaged, setEngaged] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = navigator.connection && navigator.connection.saveData;
    setAllowVideo(!mediaQuery.matches && !saveData);
  }, []);

  /**
   * Start the hero video on the visitor's first interaction, not on load.
   *
   * This is a bandwidth decision, not an LCP one — measured, the video was never
   * the LCP element: a 71KB encode and a 2.2MB encode both produced the same LCP,
   * and with the video fully off the load the metric did not change either. What
   * the video did do was put 6.6MB of media on the homepage's initial fetch.
   *
   * Gating on the first interaction takes media from 6,657KB to 0KB on first load
   * (page total 8,365KB -> 1,642KB) and the poster carries the paint instead. Any
   * pointer, key, wheel, touch or scroll starts playback. Visitors who never
   * interact see the poster, which is the same first frame.
   */
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const engage = () => setEngaged(true);
    const opts = { once: true, passive: true };
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'];
    events.forEach((e) => window.addEventListener(e, engage, opts));
    return () => events.forEach((e) => window.removeEventListener(e, engage));
  }, []);

  useEffect(() => {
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

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero__background">
        {/* Server-rendered poster layer.
            The hero background used to be empty in the server HTML — the <video>
            only mounts after hydration, gated on an IntersectionObserver — so the
            region painted nothing until JS ran. A plain <picture> here paints with
            the document and is the final LCP element: Chrome reports it at
            212-228ms on the mobile profile under real Fast 4G throttling, with a
            fetchpriority=high 19KB WebP.
            (It did not, on its own, give `/` an LCP entry: the homepage reported
            zero candidates for a separate reason. See Ministries.css.)
            The video fades in on top once it has a frame, and the filter matches
            .hero__video so the hand-off is invisible. */}
        <picture className="hero__poster">
          <source
            type="image/webp"
            srcSet="/hero-poster-960.webp 960w, /hero-poster-1920.webp 1920w"
            sizes="100vw"
          />
          <img
            src="/hero-poster.jpg"
            srcSet="/hero-poster-960.jpg 960w, /hero-poster.jpg 1920w"
            sizes="100vw"
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <HeroVideo
          onError={handleVideoError}
          shouldLoadVideo={isInView && allowVideo && engaged}
        />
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
            <Link href="/visit" className="hero__button hero__button--primary">
              Plan Your Visit
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
