// Programmer by Thapza
"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './WorshipShowcase.css';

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
                  <span className="stat-number">4</span>
                  <span className="stat-label">Albums</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">195K+</span>
                  <span className="stat-label">Monthly Listeners</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">8M+</span>
                  <span className="stat-label">Top Song Plays</span>
                </div>
              </div>
            </div>

            <div className="music-description">
              <p>
                Experience the heart of NBCFC through our worship music collection.
                From Johannesburg, South Africa, serving under Apostle Nicky and Ps Lilian van der Westhuizen.
                Our mandate is to reveal the glory of God through praise and worship with signs, wonders, and miracles.
              </p>
            </div>

            {/* Buttons — proper <a> tags */}
            <div className="music-actions">
              <motion.a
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
              </motion.a>

              <motion.a
                href="https://open.spotify.com/artist/4Bk80wkWEuqJEGp5RRxKAb"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-music-btn"
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <span className="btn-text">Listen on Spotify</span>
                <div className="btn-sound-wave"></div>
              </motion.a>
            </div>
          </div>

          {/* Decorative sound waves */}
          <div className="music-visual-effects">
            <div className="sound-wave-1"></div>
            <div className="sound-wave-2"></div>
            <div className="sound-wave-3"></div>
          </div>
        </motion.div>

        {/* Featured albums */}
        <motion.div
          className="featured-albums-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="albums-header">
            <h4 className="albums-title">Featured Albums</h4>
            <p className="albums-subtitle">Available Now — Our Latest Worship Collection</p>
          </div>

          <div className="albums-preview-grid">
            {[
              { title: 'Everlasting God', sub: 'Live • 2025' },
              { title: 'His Presence',    sub: '2024' },
              { title: 'This Is That Revival', sub: 'Live • 2023' },
            ].map((album) => (
              <div key={album.title} className="album-preview-card">
                <div className="album-placeholder">
                  <div className="album-title-text">{album.title}</div>
                  <div className="album-subtitle-text">{album.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <motion.a
            href="/worship"
            className="view-all-albums-btn"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>View All Albums</span>
            <div className="btn-glow-effect"></div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default WorshipShowcase;
