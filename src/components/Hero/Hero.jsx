'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, staggerContainer } from '../Animations/Animations';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero__background">
        <motion.div
          className="hero__video-wrapper"
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <video
            className="hero__video"
            src="/hero.mp4"
            poster="/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={(e) => {
              // Ensure video is visible when loaded
              e.target.style.display = 'block';
            }}
            onError={(e) => {
              // Hide video if it fails to load
              console.error('Hero video failed to load:', e);
              e.target.style.display = 'none';
            }}
          >
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
      <motion.div 
        className="hero__content"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.h1 
          className="hero__title" 
          style={{color: 'var(--nbcfc-primary)'}}
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          Welcome to NBCFC
        </motion.h1>
        <motion.p 
          className="hero__subtitle"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          We're so glad you're here.
        </motion.p>
        <motion.p 
          className="hero__description"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          Experience an EPIC encounter with God every Sunday.
        </motion.p>
        <motion.div 
          className="hero__buttons"
          variants={fadeInLeft}
          initial="initial"
          animate="animate"
        >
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
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
