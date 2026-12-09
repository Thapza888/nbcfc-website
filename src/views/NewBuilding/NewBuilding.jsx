'use client';

// New Building Project Page
// Programmer: Thapza

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../components/Animations/Animations';
import { PLEDGE_SECTION_VISIBLE } from '../../lib/pledge/visibility';
import './NewBuilding.css';

// Section after the existing give-now CTA. Lazy-loaded because it carries
// its own bundle and the modal form fires only when a user opens it.
//
// While the pledge section is hidden this component is never rendered, so the
// chunk is never requested either — `dynamic()` only triggers its import on
// first render. The rest of this page is unaffected: the vision, progress and
// "Partner With Us" sections stay public, and that CTA points at /giving, not
// at the pledge form.
const PledgeSection = dynamic(() => import('../../components/Pledge/PledgeSection'), {
  ssr: false,
  loading: () => null,
});

/* The architectural renders are served from this origin, not from Squarespace.
   Squarespace held them as WebP originals and answered every request with
   `image/webp` — including a request that named `content-type=image/jpeg`, which
   it ignored. A device that cannot decode WebP therefore drew nothing at all on
   this page and on /our-story. The originals were downloaded, resized to the
   width each slot actually renders at, and re-encoded as progressive JPEG, which
   every browser since 1996 can read. That also removes a third-party host from
   the critical path and lets our CDN cache under its own headers.

   Measured at 82% with mozjpeg: hero 166 KB at 1500×844, vision cards 144–171 KB
   at 1400×787, story 100 KB at 1200×675. The hero is a CSS background-image, so
   no srcSet is available — a single capped width is the honest ceiling here. */
const HERO_IMAGE = '/images/new-building/render-33-hero.jpg';

const VISION_IMAGES = [
  {
    src: '/images/new-building/render-33.jpg',
    alt: 'Architectural rendering 1 of the new building',
  },
  {
    src: '/images/new-building/render-21.jpg',
    alt: 'Architectural rendering 2 of the new building',
  },
  {
    src: '/images/new-building/render-26.jpg',
    alt: 'Architectural rendering 3 of the new building',
  },
];

const WHY_BUILDING = [
  {
    title: 'Encounter God',
    desc: 'A worship space where more people can encounter God together and experience His presence.',
  },
  {
    title: 'Live in Freedom',
    desc: 'Dedicated rooms for counselling, care, and discipleship that help people live in freedom.',
  },
  {
    title: 'Discover Purpose',
    desc: 'Environments for teaching and training where people can discover their God-given purpose.',
  },
  {
    title: 'Make a Difference',
    desc: 'A ministry base that equips teams to make a difference in our church, city, and beyond.',
  },
];

const PROGRESS_IMAGES = [
  {
    src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:good,c_limit,w_800/v1750944439/1E6A0170_a1fcpp.jpg',
    alt: 'Construction progress 1',
  },
  {
    src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:good,c_limit,w_800/v1750944437/1E6A0132_rxa4fw.jpg',
    alt: 'Construction progress 2',
  },
  {
    src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:good,c_limit,w_800/v1750944437/1E6A0122_mstgox.jpg',
    alt: 'Construction progress 3',
  },
];

const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const NewBuilding = () => {
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`building${isPageReady ? ' building--loaded' : ''}`}>
      <section className="building__hero page-hero" aria-label="New Building Project">
        <div
          className="building__hero-bg page-hero__bg"
          style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
          aria-hidden="true"
        />

        {/* The scrim sits outside the background layer so the photo can be
            dimmed to the house 0.40 without dimming the scrim with it. */}
        <div className="building__hero-overlay page-hero__overlay" aria-hidden="true" />

        <motion.div
          className="building__hero-content page-hero__content"
          initial={heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <div className="building__hero-text page-hero__text">
            <h1 className="building__hero-title page-hero__title">Legacy Project</h1>
            <p className="building__hero-subtitle page-hero__subtitle">
              We’re building for the next generation. Partner with us to create a lasting home for our church family and community.
            </p>
          </div>
          <div className="building__hero-cta page-hero__cta">
            <a className="building__btn building__btn--primary" href="#give">
              Give to the Project
            </a>
          </div>
        </motion.div>
      </section>

      {/* The shell in app/layout.tsx already renders <main>. A second main here
          made every landmark rule fail on this route (duplicate main, main not
          top-level, non-unique landmark). */}
      <div className="building__main">
        <motion.section
          id="vision"
          className="building__section building__vision"
          aria-labelledby="building-vision-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="building__container">
            <h2 id="building-vision-title" className="building__section-title">Vision</h2>
            <p className="building__section-intro">
              The church building project is centered on expanding God’s Kingdom by creating a space where more lives can be transformed. With a vision to win souls, this project is not just about constructing a physical structure but about building a spiritual home where people can encounter God, live in freedom, find purpose, and make a difference. Our goal is to provide a welcoming environment for the community, where the message of Grace and Hope reaches every heart, leading many to a personal relationship with Christ. Together, we are laying the foundation for eternal impact.
            </p>
            <div className="building__vision-grid" role="list">
              {VISION_IMAGES.map((img, i) => (
                <div key={i} className="building__vision-card" role="listitem">
                  <div className="building__vision-card-inner">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="building__vision-img"
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="why"
          className="building__section building__why"
          aria-labelledby="building-why-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="building__container">
            <h2 id="building-why-title" className="building__section-title">Why We’re Building</h2>
            <p className="building__section-intro">
              The new facility is designed around NBCFC’s vision: a life-giving church in the East Rand helping people encounter God, live in freedom, discover their purpose and make a difference.
            </p>
            <ul className="building__why-grid">
              {WHY_BUILDING.map((item, i) => (
                <motion.li
                  key={item.title}
                  className="building__why-card"
                  variants={fadeUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="building__why-content">
                    <h3 className="building__why-title">{item.title}</h3>
                    <p className="building__why-desc">{item.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        <motion.section
          id="progress"
          className="building__section building__progress"
          aria-labelledby="building-progress-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="building__container">
            <h2 id="building-progress-title" className="building__section-title">Current Progress</h2>
            <div className="building__progress-grid" role="list" aria-label="Construction progress photos">
              {PROGRESS_IMAGES.map((img, i) => (
                <div key={i} className="building__progress-card" role="listitem">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    className="building__progress-img"
                    width={800}
                    height={600}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="video"
          className="building__section building__video"
          aria-labelledby="building-video-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="building__container">
            <h2 id="building-video-title" className="building__section-title">Project Overview</h2>
            <div className="building__video-wrapper">
              <iframe
                title="New Building Project Overview"
                src="https://www.youtube.com/embed/rVxHkgsY9r4?rel=0&modestbranding=1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="building__video-iframe"
                loading="lazy"
              />
            </div>
          </div>
        </motion.section>

        <motion.section
          id="give"
          className="building__section building__cta"
          aria-labelledby="building-give-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="building__container building__cta-container">
            <h2 id="building-give-title" className="building__section-title">Partner With Us</h2>
            <p className="building__section-intro">
              Every gift brings us closer to our goal. Give toward the New Building Project and leave a legacy for generations.
            </p>
            <div className="building__cta-actions">
              <Link className="building__btn building__btn--primary" href="/giving#giving-ways">
                Give Now
              </Link>
              <Link className="building__btn building__btn--secondary" href="/contact">
                Contact Us
              </Link>
            </div>
            <p className="building__payment-note" role="note">
              <strong>Payment Reference:</strong> Name, Surname &amp; Project Legacy
            </p>
          </div>
        </motion.section>

        {/* The pledge section — barometer console plus the pledge form. This
            is the only thing hidden; everything above it stays public. */}
        {PLEDGE_SECTION_VISIBLE && <PledgeSection />}

      </div>
    </div>
  );
};

export default NewBuilding;
