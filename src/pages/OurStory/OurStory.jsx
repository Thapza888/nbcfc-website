// Programmer by Thapza
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAnalytics } from '../../hooks/useAnalytics';
import './OurStory.css';

/* ── Local animation variants (transition correctly nested) ─────── */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const MotionImage = motion(Image);

/* ── Data ───────────────────────────────────────────────────────── */
const HERO_IMAGE =
  'https://res.cloudinary.com/drto6ifro/image/upload/v1737376246/467899627_951375243681875_3400432982189408395_n_nb3snn.jpg';

const VISION_PILLARS = [
  { label: 'Encounter God',           short: 'Encounter' },
  { label: 'Live in Freedom',         short: 'Freedom'   },
  { label: 'Discover their Purpose',  short: 'Purpose'   },
  { label: 'Make a Difference',       short: 'Difference'},
];

const TIMELINE = [
  {
    year: '2004',
    title: 'Humble Beginnings',
    description:
      'The church started as a humble gathering in a pre-school, with 30 committed members passionate about their faith.',
    image: 'https://i.postimg.cc/T1VyjQHN/0c2.jpg',
  },
  {
    year: '2006',
    title: 'Moving to a Larger Space',
    description:
      'Due to rapid growth, the leadership began searching for a larger facility, marking a period filled with challenges and divine guidance.',
    image: 'https://i.postimg.cc/pTrPTyRG/100-1040.jpg',
  },
  {
    year: '2010',
    title: 'Expansion of Our Ministry',
    description:
      'As we trusted the Lord for more, we had the privilege of expanding to a 1,000-seater sanctuary.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1729173916/PHOTO-2021-06-10-07-43-16-22_hmsahr.jpg',
  },
  {
    year: 'Present',
    title: 'A Place of Transformation',
    description:
      "Today, New Beginnings stands as a spiritual home for many, offering a welcoming environment where people are transformed by Christ's love.",
    image: 'https://i.postimg.cc/nL4m9rZZ/460337640-902450555241011-2519950074067663593-n.jpg',
  },
  {
    year: 'Future',
    title: 'New Facility in Progress',
    description:
      'We are currently building a new facility where many souls and families will find salvation, and the body of Christ will unite in honour of the God we serve.',
    image:
      'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/b233eacc-9d3f-4601-8fa7-5d2c951ebe98/NBCFC_Renders_17.webp?content-type=image%2Fwebp',
  },
];

/* ── Page ───────────────────────────────────────────────────────── */
function OurStory() {
  useAnalytics('Our Story');

  return (
    <div className="our-story">
      <OurStoryHero />
      <div className="our-story__container">
        <OurStoryVision />
        <OurStoryMission />
        <OurStoryNarrative />
        <OurStoryTimeline />
        <OurStoryCta />
      </div>
    </div>
  );
}

/* ── Hero ───────────────────────────────────────────────────────── */
function OurStoryHero() {
  return (
    <section className="our-story__hero" aria-label="Our Story">
      <div className="our-story__hero-bg">
        <MotionImage
          src={HERO_IMAGE}
          alt=""
          className="our-story__hero-image"
          aria-hidden="true"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1600px"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.38 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
        />
        <div className="our-story__hero-overlay" />
      </div>

      <motion.div
        className="our-story__hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
      >
        <div className="our-story__hero-text">
          <span className="our-story__hero-eyebrow">Founded 2004 · Boksburg, South Africa</span>
          <h1 className="our-story__hero-title">
            Our Story
          </h1>
          <p className="our-story__hero-subtitle">
            From 30 people in a pre-school to a growing movement — here is the journey God has taken us on.
          </p>
        </div>
        <div className="our-story__hero-buttons">
          <a href="#our-journey" className="our-story__hero-btn our-story__hero-btn--primary">
            Our Journey
          </a>
          <Link href="/visit" className="our-story__hero-btn our-story__hero-btn--secondary">
            Join Us
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

/* ── Vision ─────────────────────────────────────────────────────── */
function OurStoryVision() {
  return (
    <motion.section
      id="vision"
      className="our-story__block our-story__vision"
      variants={fadeUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      aria-labelledby="vision-heading"
    >
      <h2 id="vision-heading" className="our-story__block-title our-story__block-title--accent">
        Our Vision
      </h2>
      <p className="our-story__vision-lead">
        A church family helping people encounter God and experience real, lasting life transformation — through four core pillars:
      </p>
      <ul className="our-story__pillars" role="list">
        {VISION_PILLARS.map((pillar, i) => (
          <motion.li
            key={pillar.short}
            className="our-story__pillar"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <span className="our-story__pillar-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="our-story__pillar-label">{pillar.label}</span>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}

/* ── Mission ─────────────────────────────────────────────────────── */
function OurStoryMission() {
  return (
    <motion.section
      id="mission"
      className="our-story__block our-story__mission"
      variants={fadeUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      aria-labelledby="mission-heading"
    >
      <h2 id="mission-heading" className="our-story__block-title our-story__block-title--accent">
        Our Mission
      </h2>
      <p className="our-story__mission-statement">
        To activate this generation in the{' '}
        <strong className="our-story__mission-highlight">supernatural power of God</strong>.
      </p>
      <p className="our-story__mission-body">
        God did not save us only to get us into heaven — He saved us so we can bring heaven down to earth.
        We believe every person has a God-given purpose, and our role is to help them find it, walk in it,
        and use it to make a difference.
      </p>
      <div className="our-story__statement-cta">
        <span className="our-story__statement-cta-label">Read our core beliefs</span>
        <Link href="/statement-of-faith" className="our-story__statement-btn">
          Statement of Faith
          <span className="our-story__statement-btn-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.section>
  );
}

/* ── Narrative ──────────────────────────────────────────────────── */
function OurStoryNarrative() {
  return (
    <motion.section
      id="about-nbcfc"
      className="our-story__block our-story__narrative"
      variants={fadeUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.15 }}
      aria-labelledby="narrative-heading"
    >
      <h2 id="narrative-heading" className="our-story__block-title our-story__block-title--accent">
        Who We Are
      </h2>
      <div className="our-story__narrative-body">
        <p>
          New Beginnings Christian Family Church was founded in 2004 with a vision to create a place where
          people could experience God's love, healing, and a fresh start. What began as a small group in a
          pre-school quickly grew into a vibrant community, driven by faith and a passion to share the Gospel.
        </p>
        <p>
          Through challenges and miracles, the church expanded — establishing impactful ministries for youth,
          young adults, children, and welfare. Today, NBCFC stands as a beacon of hope, transforming lives
          through the power of Christ and continuing to grow both spiritually and numerically.
        </p>
        <p>
          As we build a new facility, we remain committed to our mission of leading people to salvation and
          uniting the body of Christ in honouring God.
        </p>
      </div>
    </motion.section>
  );
}

/* ── Timeline ───────────────────────────────────────────────────── */
function OurStoryTimeline() {
  return (
    <section
      id="our-journey"
      className="our-story__timeline-wrap"
      aria-label="Our journey timeline"
    >
      <motion.h2
        className="our-story__timeline-heading"
        variants={fadeUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        Our Journey
      </motion.h2>

      <ol className="our-story__timeline">
        {TIMELINE.map((item, index) => (
          <motion.li
            key={`${item.year}-${index}`}
            className={`our-story__timeline-item our-story__timeline-item--${index % 2 === 0 ? 'even' : 'odd'}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <div className="our-story__timeline-card">
              <div className="our-story__timeline-media">
                <Image
                  src={item.image}
                  alt={item.title}
                  className="our-story__timeline-image"
                  loading="lazy"
                  width={800}
                  height={450}
                  sizes="(max-width: 768px) 100vw, 800px"
                />
                <span className="our-story__timeline-year" aria-label={`Year: ${item.year}`}>
                  {item.year}
                </span>
              </div>
              <div className="our-story__timeline-content">
                <h3 className="our-story__timeline-title">{item.title}</h3>
                <p className="our-story__timeline-desc">{item.description}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* ── CTA ─────────────────────────────────────────────────────────── */
function OurStoryCta() {
  return (
    <motion.section
      id="join-us"
      className="our-story__cta"
      variants={fadeUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="our-story__cta-title">Join Us This Sunday</h2>
      <p className="our-story__cta-text">
        Experience a place where you can encounter God, live in freedom, and discover your purpose.
      </p>
      <div className="our-story__cta-buttons">
        <Link href="/visit" className="our-story__cta-btn our-story__cta-btn--primary">
          Plan Your Visit
        </Link>
        <Link href="/growth-track" className="our-story__cta-btn our-story__cta-btn--secondary">
          Growth Track
        </Link>
      </div>
    </motion.section>
  );
}

export default OurStory;
