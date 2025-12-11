// Programmer by Thapza
"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './WorshipShowcase.css';

const WorshipShowcase = () => {
  return (
    <section className="worship-showcase">
      {/* Music-Focused Background */}
      <div className="music-bg-container">
        <div className="sound-wave-layer"></div>
        <div className="music-gradient-layer"></div>
        <div className="rhythm-pattern-layer"></div>
      </div>

      {/* Main Container */}
      <div className="worship-container">
        {/* Music-Focused Header */}
        <motion.div 
          className="worship-header"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="music-badge">
            <span className="badge-text">Music</span>
            <div className="badge-pulse"></div>
          </div>
          <h2 className="worship-title">
            <span className="title-main">NBCFC Worship</span>
            <span className="title-sub">Albums & Music</span>
          </h2>
          <p className="worship-subtitle">
            Discover our collection of worship albums and experience God's presence through music
          </p>
        </motion.div>

        {/* Music Showcase Card */}
        <motion.div 
          className="music-showcase-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Album Cover Area */}
          <div className="album-cover-section">
            <div className="album-cover-container">
              <img
                src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMG84Z3RoN3c3MDR6bmVpeHQ5Z2FrNzhlNzRwb3lvZWUzdWZ6bjlpbyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3RYriXZgbxlzyonXxN/giphy.gif"
                alt="NBCFC Worship Album"
                className="album-cover-image"
              />
              <div className="album-overlay"></div>
              <div className="album-glow-effect"></div>
            </div>
          </div>

          {/* Music Info Section */}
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

            {/* Music Actions */}
            <div className="music-actions">
              <motion.button 
                className="primary-music-btn"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <span className="btn-text">Browse Albums</span>
                <div className="btn-music-effect"></div>
              </motion.button>

              <motion.button 
                className="secondary-music-btn"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <span className="btn-text">Listen Now</span>
                <div className="btn-sound-wave"></div>
              </motion.button>
            </div>
          </div>

          {/* Music Visual Effects */}
          <div className="music-visual-effects">
            <div className="sound-wave-1"></div>
            <div className="sound-wave-2"></div>
            <div className="sound-wave-3"></div>
          </div>
        </motion.div>

        {/* Featured Albums Preview */}
        <motion.div 
          className="featured-albums-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="albums-header">
            <h4 className="albums-title">Featured Albums</h4>
            <p className="albums-subtitle">Available Now - Our Latest Worship Collection</p>
          </div>

          <div className="albums-preview-grid">
            <div className="album-preview-card">
              <div className="album-placeholder">
                <div className="album-title-text">Everlasting God</div>
                <div className="album-subtitle-text">Live • 2025</div>
              </div>
            </div>
            <div className="album-preview-card">
              <div className="album-placeholder">
                <div className="album-title-text">His Presence</div>
                <div className="album-subtitle-text">2024</div>
              </div>
            </div>
            <div className="album-preview-card">
              <div className="album-placeholder">
                <div className="album-title-text">This Is That Revival</div>
                <div className="album-subtitle-text">Live • 2023</div>
              </div>
            </div>
          </div>

          <motion.button 
            className="view-all-albums-btn"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>View All Albums</span>
            <div className="btn-glow-effect"></div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WorshipShowcase;