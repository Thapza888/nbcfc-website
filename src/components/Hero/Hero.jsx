'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const YOUTUBE_LIVE_URL = 'https://www.youtube.com/@NBCFConline/live';
const HERO_IMAGE_URL = 'https://res.cloudinary.com/dzqygyvhx/image/upload/w_1920,h_1080,c_fill,q_auto:best,f_auto,dpr_2.0/v1753357652/1E6A1323_bzgwbg.webp';

const FORCE_LIVE_FOR_TESTING = process.env.NEXT_PUBLIC_HAS_LIVE_SERVICE === 'true';

function Hero() {
  const [isLive, setIsLive] = useState(FORCE_LIVE_FOR_TESTING);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (FORCE_LIVE_FOR_TESTING) return;
    fetch('/api/youtube?action=live', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => setIsLive(!!data?.isLive))
      .catch(() => setIsLive(false));
  }, []);

  return (
    <section className="hero">
      <div className="hero__background">
        {videoFailed && (
          <div
            className="hero__background-image"
            style={{ backgroundImage: `url(${HERO_IMAGE_URL})` }}
            role="img"
            aria-label="NBCFC hero background"
          />
        )}
        <motion.div
          className="hero__video-wrapper"
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{ display: videoFailed ? 'none' : undefined }}
        >
          <video
            className="hero__video"
            src="/hero.mp4?v=2"
            poster={HERO_IMAGE_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={(e) => {
              e.target.style.display = 'block';
            }}
            onError={() => {
              setVideoFailed(true);
            }}
          >
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
      <motion.div
        className="hero__content"
        initial={heroContentTransition.initial}
        animate={heroContentTransition.animate}
        transition={heroContentTransition.transition}
      >
        <h1
          className="hero__title"
          style={{ color: 'var(--nbcfc-primary)' }}
        >
          Welcome to NBCFC
        </h1>
        <p className="hero__subtitle">
          We're so glad you're here.
        </p>
        <p className="hero__description">
          Experience an EPIC encounter with God every Sunday.
        </p>
        <div className="hero__buttons">
          {isLive && (
            <motion.a
              href={YOUTUBE_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__live-button"
              aria-label="Watch NBCFC Sunday Celebration live on YouTube"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="hero__live-dot" aria-hidden="true" />
              LIVE NOW
            </motion.a>
          )}
          <motion.a
            href="/sermons"
            className="hero__button hero__button--primary"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch the Sermon
          </motion.a>
          <motion.a
            href="/about"
            className="hero__button hero__button--secondary"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn About Us
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
