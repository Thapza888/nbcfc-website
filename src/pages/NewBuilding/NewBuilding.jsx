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

const HERO_IMAGE =
  'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/a190e651-a807-4341-8189-a4e57db41cd1/NBCFC_Renders_33.webp?content-type=image%2Fwebp&format=1500w';

/* Squarespace's CDN derives width variants from `format=<N>w`, and only at
   certain steps: measured from the origin, no parameter returns 499,290 B,
   `format=1600w` also returns 499,290 B (inert), while 1500w / 1400w / 1200w
   all return 192,890 B and 1000w returns 91,942 B. 1500w is the widest step
   that actually derives. This is a CSS background-image, so no srcSet is
   available — a single capped width is the honest ceiling here. */

const VISION_IMAGES = [
  {
    src: 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/a190e651-a807-4341-8189-a4e57db41cd1/NBCFC_Renders_33.webp?content-type=image%2Fwebp',
    alt: 'Architectural rendering 1 of the new building',
  },
  {
    src: 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/eb9d703b-0e80-4260-a614-bbbbf9cc8c83/NBCFC_Renders_21.webp?content-type=image%2Fwebp',
    alt: 'Architectural rendering 2 of the new building',
  },
  {
    src: 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/927d1e07-be98-45cb-9d40-f9c3b9cc175d/NBCFC_Renders_26.webp?content-type=image%2Fwebp',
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
