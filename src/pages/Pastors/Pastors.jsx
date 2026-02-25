// Programmer by Thapza
'use client';
import React from 'react';
import { motion } from 'framer-motion';
import PastorSection from '../../components/Pastors/PastorSection';
import MinistrySection from '../../components/Pastors/MinistrySection';
import './Pastors.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

function Pastors() {
  return (
    <div className="pastors-page">
      <section className="pastors-page__hero" aria-label="Our Pastors">
        <div className="pastors-page__hero-overlay" />
        <motion.div
          className="pastors-page__hero-content"
          initial={heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <span className="pastors-page__hero-label">Leadership</span>
          <h1 className="pastors-page__hero-title">Our Pastors</h1>
          <p className="pastors-page__hero-subtitle">
            Guided by faith, driven by love, committed to serving our community
          </p>
        </motion.div>
      </section>

      <PastorSection />
      <MinistrySection />
    </div>
  );
}

export default Pastors;
