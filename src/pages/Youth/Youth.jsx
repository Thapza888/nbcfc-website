'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAnalytics } from '../../hooks/useAnalytics';
import { Calendar, Users, Heart, Zap, ChevronLeft, ChevronRight, Instagram, Facebook, Youtube, Link as LinkIcon, MessageCircle } from 'lucide-react';
import './Youth.css';

const HERO_IMAGE = 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634862106_1293418779477518_2585440309008190660_n_yfltfs.jpg';
const LEADERS_IMAGE = 'https://res.cloudinary.com/drto6ifro/image/upload/v1729328259/optimized_image_23_wjwobz.webp';

/* Gallery images – 418 Youth moments */
const GALLERY_IMAGES = [
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634052792_1293419002810829_2471137089335118502_n_scgxh4.jpg', alt: '418 Youth group moment 1' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634862106_1293418779477518_2585440309008190660_n_yfltfs.jpg', alt: '418 Youth group moment 2' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/636030042_1294825929336803_8649256477691605068_n_dhwaxs.jpg', alt: '418 Youth group moment 3' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634052974_1293418992810830_1565594234861054047_n_a9gcz0.jpg', alt: '418 Youth group moment 4' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634053035_1293419146144148_9215429311559723250_n_zpjxvp.jpg', alt: '418 Youth group moment 5' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721310/634639118_1293418866144176_2642423778736645335_n_vcuing.jpg', alt: '418 Youth group moment 6' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721305/634844647_1293418796144183_9165784866037082235_n_c4vwjq.jpg', alt: '418 Youth group moment 7' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721294/634258756_1293419119477484_1140368694189058457_n_ba9bkn.jpg', alt: '418 Youth group moment 8' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721284/634356372_1293419126144150_5790577281878304082_n_f9vyq3.jpg', alt: '418 Youth group moment 9' },
];

const SOCIAL_LINKS = [
  {
    label: 'All 418 Youth Links',
    href: 'https://linktr.ee/418YTH?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGndYOptHsuo3FeY5Twogkx9xoeRAMj5nGVLD-iGqiJkmyOJ3GHyRAGqohPQKI_aem_yOFM9by9TXlRtkJ8FuMLJQ',
    icon: LinkIcon,
  },
  { label: 'Threads', href: 'https://www.threads.com/@418yth', icon: MessageCircle },
  { label: 'Instagram', href: 'https://www.instagram.com/418yth', icon: Instagram },
  { label: 'YouTube', href: 'https://www.youtube.com/results?search_query=418+yth', icon: Youtube },
];

/* Update with your church banking details for 418 Youth giving */
const BANKING = {
  accountName: 'NBCFC',
  bank: 'First National Bank',
  accountNumber: '62844306755',
  branchCode: '250-655',
  reference: '418 Youth',
};

const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const MotionImage = motion(Image);

function YouthGallery({ images }) {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const touchRef = useRef(null);
  const next = () => setCurrent((prev) => (prev + 1) % images.length);
  const prev = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    const updateAutoPlay = () => {
      if (typeof window === 'undefined') return;
      setAutoPlay(window.matchMedia('(min-width: 768px)').matches);
    };

    updateAutoPlay();
    window.addEventListener('resize', updateAutoPlay);
    return () => window.removeEventListener('resize', updateAutoPlay);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [images.length, autoPlay]);

  const handleTouchStart = (e) => { touchRef.current = e.targetTouches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (!touchRef.current) return;
    const diff = touchRef.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    else if (diff < -40) prev();
  };

  return (
    <div className="youth-page__gallery" aria-label="418 Youth gallery">
      <div
        className="youth-page__gallery-track"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="youth-page__gallery-slide"
            aria-hidden={i !== current}
            style={{ opacity: i === current ? 1 : 0, pointerEvents: i === current ? 'auto' : 'none' }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              className="youth-page__gallery-img"
              width={1200}
              height={675}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 720px"
            />
          </div>
        ))}
      </div>
      <button type="button" className="youth-page__gallery-btn youth-page__gallery-btn--prev" onClick={prev} aria-label="Previous image">
        <ChevronLeft aria-hidden="true" />
      </button>
      <button type="button" className="youth-page__gallery-btn youth-page__gallery-btn--next" onClick={next} aria-label="Next image">
        <ChevronRight aria-hidden="true" />
      </button>
      <div className="youth-page__gallery-dots">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`youth-page__gallery-dot ${i === current ? 'youth-page__gallery-dot--active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function Youth() {
  useAnalytics('418 Youth');

  return (
    <div className="youth-page">
      {/* Hero */}
      <section className="youth-page__hero" aria-label="418 Youth">
        <div className="youth-page__hero-bg">
          <MotionImage
            src={HERO_IMAGE}
            alt=""
            className="youth-page__hero-image"
            fill
            priority
            sizes="100vw"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <div className="youth-page__hero-overlay" />
        </div>
        <motion.div
          className="youth-page__hero-content"
          initial={heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <div className="youth-page__hero-text">
            <span className="youth-page__hero-eyebrow">Ages 12–18 · NBCFC Next Gen</span>
            <h1 className="youth-page__hero-title">418 Youth</h1>
            <p className="youth-page__hero-subtitle">
              A place where young people discover their identity in Christ, grow in faith, and do life together.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Leadership + Mission + Vision (ref: LED BY, Luke 4:18-19, Our Vision) */}
      <section className="youth-page__section youth-page__leadership" id="leadership" aria-labelledby="youth-leadership-heading">
        <div className="youth-page__leadership-inner container">
          <div className="youth-page__leadership-content">
            <p className="youth-page__led-by" id="youth-leadership-heading">LED BY</p>
            <h2 className="youth-page__leaders-name">Ps Tshepiso &amp; Khanyi Malahlela</h2>
            <p className="youth-page__mission">
              418 Youth is rooted in Luke 4:18-19, embracing Christ&apos;s mission to bring freedom and transformation. As part of the NBCFC family, we help teenagers{' '}
              <span className="youth-page__mission-highlight">Encounter God, Live in Freedom, Discover their Purpose &amp; Make a Difference</span>
              {' '}in their generation.
            </p>
            <div className="youth-page__vision-box">
              <p className="youth-page__vision-title">Our Vision</p>
              <p className="youth-page__vision-pillars">Encounter | Freedom | Purpose | Difference</p>
            </div>
          </div>
          <div className="youth-page__leadership-image-wrap">
            <Image
              src={LEADERS_IMAGE}
              alt="Ps Tshepiso and Khanyi Malahlela — 418 Youth leaders"
              className="youth-page__leadership-image"
              width={800}
              height={600}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 520px"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="youth-page__section youth-page__about" id="about">
        <div className="youth-page__container container">
          <h2 className="youth-page__section-title">Who We Are</h2>
          <p className="youth-page__lead">
            418 Youth is the youth ministry of NBCFC. We create a safe, fun environment where teenagers can be themselves, ask big questions, and grow in their relationship with Jesus.
          </p>
          <p className="youth-page__body">
            Whether you&apos;re new to faith or have been following Jesus for years, you belong here. We worship, study the Bible, hang out, and do life together — so you never have to walk alone.
          </p>
        </div>
      </section>

      {/* When We Meet */}
      <section className="youth-page__section youth-page__when" id="when">
        <div className="youth-page__container container">
          <h2 className="youth-page__section-title">When We Meet</h2>
          <div className="youth-page__meet-card">
            <Calendar className="youth-page__meet-icon" aria-hidden="true" />
            <div>
              <p className="youth-page__meet-time">Fridays at 7:00 PM</p>
              <p className="youth-page__meet-note">418 Youth Night — in person at NBCFC</p>
              <Link href="/visit" className="youth-page__meet-link">Get directions &amp; service info</Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="youth-page__section youth-page__what" id="what">
        <div className="youth-page__container container">
          <h2 className="youth-page__section-title">What We Do</h2>
          <ul className="youth-page__values">
            <li>
              <Users className="youth-page__value-icon" aria-hidden="true" />
              <span><strong>Community</strong> — Real friendships and a crew that has your back.</span>
            </li>
            <li>
              <Zap className="youth-page__value-icon" aria-hidden="true" />
              <span><strong>Growth</strong> — Bible-based teaching and discussions that meet you where you are.</span>
            </li>
            <li>
              <Heart className="youth-page__value-icon" aria-hidden="true" />
              <span><strong>Worship &amp; Fun</strong> — Music, games, events, and nights you&apos;ll actually want to be at.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Image carousel gallery */}
      <section className="youth-page__section youth-page__gallery-section" id="gallery" aria-labelledby="youth-gallery-title">
        <div className="youth-page__container container">
          <h2 className="youth-page__section-title" id="youth-gallery-title">Gallery</h2>
          <YouthGallery images={GALLERY_IMAGES} />
        </div>
      </section>

      {/* Social media */}
      <section className="youth-page__section youth-page__social-section" id="connect" aria-labelledby="youth-social-title">
        <div className="youth-page__container container">
          <h2 className="youth-page__section-title" id="youth-social-title">Follow Us</h2>
          <p className="youth-page__social-intro">Stay connected with 418 Youth and NBCFC online.</p>
          <div className="youth-page__social-links">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="youth-page__social-link"
                aria-label={`Follow on ${label}`}
              >
                <Icon className="youth-page__social-icon" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Partner with our mission – banking details */}
      <section className="youth-page__section youth-page__partner-section" id="partner" aria-labelledby="youth-partner-title">
        <div className="youth-page__container container">
          <h2 className="youth-page__section-title" id="youth-partner-title">Partner With Our Mission</h2>
          <p className="youth-page__partner-intro">Your generosity helps us reach more young people. Use the banking details below for 418 Youth giving.</p>
          <div className="youth-page__banking-card">
            <h3 className="youth-page__banking-heading">Banking Details</h3>
            <p className="youth-page__banking-ref">Reference: <strong>{BANKING.reference}</strong></p>
            <dl className="youth-page__banking-list">
              <div className="youth-page__banking-row">
                <dt>Account Name</dt>
                <dd>{BANKING.accountName}</dd>
              </div>
              <div className="youth-page__banking-row">
                <dt>Bank</dt>
                <dd>{BANKING.bank}</dd>
              </div>
              <div className="youth-page__banking-row youth-page__banking-row--highlight">
                <dt>Account Number</dt>
                <dd>{BANKING.accountNumber}</dd>
              </div>
              <div className="youth-page__banking-row">
                <dt>Branch Code</dt>
                <dd>{BANKING.branchCode}</dd>
              </div>
            </dl>
            <Link href="/giving" className="youth-page__banking-cta">Give Online</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="youth-page__section youth-page__cta">
        <div className="youth-page__container container">
          <h2 className="youth-page__cta-title">Ready to Join?</h2>
          <p className="youth-page__cta-text">Come along this Friday or check out our events. No sign-up required — just show up.</p>
          <div className="youth-page__cta-buttons">
            <Link href="/events" className="youth-page__cta-btn youth-page__cta-btn--primary">View 418 Youth Events</Link>
            <Link href="/visit" className="youth-page__cta-btn youth-page__cta-btn--secondary">Visit NBCFC</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Youth;
