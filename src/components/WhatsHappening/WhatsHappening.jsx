'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './WhatsHappening.css';

/**
 * Image-free, date-free invitation band.
 * Its only job is to walk people through the door to /events —
 * so it carries no event data at all, which also keeps the
 * events dataset out of the homepage bundle.
 */
function WhatsHappening() {
  const reduceMotion = useReducedMotion();

  const rise = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
  });

  return (
    <section className="whats-happening" aria-labelledby="whats-happening-heading">
      <div className="whats-happening__inner">
        <motion.span className="whats-happening__eyebrow" {...rise(0)}>
          Life at NBCFC
        </motion.span>

        <motion.h2
          id="whats-happening-heading"
          className="whats-happening__title"
          {...rise(0.06)}
        >
          There&rsquo;s always something{' '}
          <span className="whats-happening__accent">happening</span> at NBCFC.
        </motion.h2>

        <motion.p className="whats-happening__lede" {...rise(0.12)}>
          Come and see — Sunday services, youth nights, kids ministry, small groups and conferences.
        </motion.p>

        <motion.div className="whats-happening__action" {...rise(0.18)}>
          <Link href="/events" className="whats-happening__cta">
            <span>See what&rsquo;s on</span>
            <ArrowRight className="whats-happening__cta-icon" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default WhatsHappening;
