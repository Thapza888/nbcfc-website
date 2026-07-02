'use client';

import React, { useState, useEffect, useRef, memo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import './Hero.css';

const YOUTUBE_LIVE_URL = 'https://www.youtube.com/@NBCFConline/live';
const HERO_VIDEO_SRC = '/hero-timeline.mp4?v=2';
const FORCE_LIVE_FOR_TESTING = process.env.NEXT_PUBLIC_HAS_LIVE_SERVICE === 'true';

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
const LiveButton = memo(function LiveButton() {
  return (
    <motion.a
      href={YOUTUBE_LIVE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="hero__live-button"
      aria-label="Watch NBCFC Sunday Celebration live on YouTube"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      LIVE NOW
    </motion.a>
  );
});

function Hero() {
  const [isLive, setIsLive] = useState(FORCE_LIVE_FOR_TESTING);
  const [isInView, setIsInView] = useState(false);
  const [allowVideo, setAllowVideo] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = navigator.connection && navigator.connection.saveData;
    setAllowVideo(!mediaQuery.matches && !saveData);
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
            We're so glad you're here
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
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <Link href="#latest-message" className="hero__button hero__button--secondary">
              Watch Latest Message
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
