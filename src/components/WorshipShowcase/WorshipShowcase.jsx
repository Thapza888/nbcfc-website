// Programmer by Thapza
"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import './WorshipShowcase.css';

const MotionLink = motion(Link);

const ALBUM_IMG = 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1771507177/634884415_1293419082810821_1229684874845654523_n_rvldqg.jpg';

const WorshipShowcase = () => {
  return (
    <section className="worship-showcase">
      {/* Background layers */}
      <div className="music-bg-container">
        <div className="sound-wave-layer"></div>
        <div className="music-gradient-layer"></div>
        <div className="rhythm-pattern-layer"></div>
      </div>

      <div className="worship-container">
        {/* Header */}
        <motion.div
          className="worship-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="worship-title">
            <span className="title-main">NBCFC Worship</span>
            <span className="title-sub">Albums &amp; Music</span>
          </h2>
          <p className="worship-subtitle">
            Discover our collection of worship albums and experience God's presence through music
          </p>
        </motion.div>

        {/* Main showcase card */}
        <motion.div
          className="music-showcase-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Album cover */}
          <div className="album-cover-section">
            <div className="album-cover-container">
              <img
                src={ALBUM_IMG}
                alt="NBCFC Worship — live worship at NBCFC"
                className="album-cover-image"
                loading="lazy"
              />
              <div className="album-overlay"></div>
              <div className="album-glow-effect"></div>
            </div>
          </div>

          {/* Info */}
          <div className="music-info-section">
            <div className="album-info">
              <h3 className="album-title">NBCFC Worship Collection</h3>
              <p className="album-artist">NBCFC Worship Team</p>
              <div className="album-stats">
                <div className="stat-item">
                  <span className="stat-number">8+</span>
                  <span className="stat-label">Releases</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">3</span>
                  <span className="stat-label">Platforms</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">Live &amp; Studio</span>
                  <span className="stat-label">Projects</span>
                </div>
              </div>
            </div>

            <div className="music-description">
              <p>
                NBCFC Worship captures the sound of our house—from revival moments like
                &nbsp;&quot;This Is That Revival&quot; and &quot;Everlasting God (Live)&quot; to albums such as
                &nbsp;&quot;His Presence&quot; and singles like &quot;Face to Face&quot; and &quot;Revival Fire Fall.&quot;
                From Johannesburg, South Africa, serving under Apostle Nicky and Ps Lillian van der Westhuizen,
                our heart is to reveal the glory of God through praise and worship with signs, wonders, and miracles.
              </p>
            </div>

            {/* Buttons — internal use Next Link */}
            <div className="music-actions">
              <MotionLink
                href="/worship"
                className="primary-music-btn"
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <span className="btn-text">Browse Albums</span>
                <div className="btn-music-effect"></div>
              </MotionLink>
            </div>
          </div>

          {/* Decorative sound waves */}
          <div className="music-visual-effects">
            <div className="sound-wave-1"></div>
            <div className="sound-wave-2"></div>
            <div className="sound-wave-3"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorshipShowcase;
