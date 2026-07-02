'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from '../../components/Animations/Animations';
import HeartbeatPromoVideo from './HeartbeatPromoVideo';
import {
  HEARTBEAT_HERO_IMAGE,
  HEARTBEAT_POSTER_ALT,
  HEARTBEAT_PROMO_VIDEO_ID,
  HEARTBEAT_REGISTRATION_URL,
  HEARTBEAT_VENUE,
} from '../../lib/heartbeatConferencePromo.data';
import './HeartbeatConferencePromo.css';

const scrollRevealViewport = { once: true, margin: '-80px' };

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

const timelineItemVariants = {
  initial: { opacity: 0, x: 24 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

const timelineStagger = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

export default function HeartbeatConferencePromo() {
  const [isPageReady, setIsPageReady] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalForm, setModalForm] = useState({
    firstName: '',
    surname: '',
    email: '',
    phone: ''
  });
  const [modalStatus, setModalStatus] = useState({ type: '', message: '' });
  const [modalSubmitting, setModalSubmitting] = useState(false);
  const scrollAnimRef = useRef(null);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    if (scrollAnimRef.current) {
      cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = null;
    }

    const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 88;
    const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      window.history.replaceState(null, '', `#${id}`);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = Math.min(1100, Math.max(750, Math.abs(distance) * 0.55));
    let startTime = null;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        scrollAnimRef.current = requestAnimationFrame(step);
      } else {
        scrollAnimRef.current = null;
        window.history.replaceState(null, '', `#${id}`);
      }
    };

    scrollAnimRef.current = requestAnimationFrame(step);
  }, []);

  const handleSectionLink = useCallback(
    (event, id) => {
      event.preventDefault();
      scrollToSection(id);
    },
    [scrollToSection]
  );

  const openModal = useCallback(() => {
    setIsModalOpen(true);
    setModalStatus({ type: '', message: '' });
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleModalChange = (event) => {
    setModalForm({
      ...modalForm,
      [event.target.name]: event.target.value
    });
  };

  const handleModalSubmit = async (event) => {
    event.preventDefault();
    setModalSubmitting(true);
    setModalStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/survey-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          surveyType: 'heartbeat-waiting-list',
          firstName: modalForm.firstName,
          surname: modalForm.surname,
          email: modalForm.email,
          phone: modalForm.phone,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your request. Please email admin@nbcfc.org.za.');
      }

      setModalStatus({ type: 'success', message: 'Your waiting-list request has been sent. We will contact you soon.' });
      setModalForm({ firstName: '', surname: '', email: '', phone: '' });
    } catch (err) {
      setModalStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'An unexpected error occurred. Please email admin@nbcfc.org.za.',
      });
    } finally {
      setModalSubmitting(false);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPageReady(true);
      return;
    }
    const raf = requestAnimationFrame(() => setIsPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollAnimRef.current) cancelAnimationFrame(scrollAnimRef.current);
    };
  }, []);

  return (
    <div className={`heartbeat-conference${isPageReady ? ' heartbeat-conference--loaded' : ''}`}>
      <section className="heartbeat-conference__hero" aria-labelledby="heartbeat-conference-title">
        <div className="heartbeat-conference__hero-bg" aria-hidden="true">
          <div className="heartbeat-conference__hero-paper" />
          <div
            className="heartbeat-conference__hero-art"
            style={{ backgroundImage: `url(${HEARTBEAT_HERO_IMAGE})` }}
          />
          <div className="heartbeat-conference__hero-pink-ribbon" />
          <div className="heartbeat-conference__hero-blue-slope" />
          <div className="heartbeat-conference__hero-grain" />
        </div>

        <div className="heartbeat-conference__hero-inner container">
          <motion.div
            className="heartbeat-conference__hero-copy"
            variants={staggerContainer}
            initial="initial"
            animate={isPageReady ? 'animate' : 'initial'}
          >
            <motion.p className="heartbeat-conference__eyebrow" variants={fadeInUp}>
              NBCFC Women
            </motion.p>
            <motion.h1
              id="heartbeat-conference-title"
              className="heartbeat-conference__title"
              variants={fadeInUp}
            >
              Heartbeat Women&apos;s
              <span className="heartbeat-conference__title-script">Conference</span>
            </motion.h1>
            <motion.p className="heartbeat-conference__hero-dates" variants={fadeInUp}>
              28 &amp; 29 August 2026 &middot; Fri 7:00 PM &amp; Sat 9:00 AM - 1:00 PM &middot; Registration required
            </motion.p>
            <motion.p className="heartbeat-conference__lead" variants={fadeInUp}>
              Join us for a powerful two-day gathering designed to awaken your spirit, align your heart with God&apos;s
              rhythm, and connect with a community of women running after His presence.
            </motion.p>
            <motion.p className="heartbeat-conference__venue-line" variants={fadeInUp}>
              NBCFC &middot; {HEARTBEAT_VENUE}
            </motion.p>

            <motion.div className="heartbeat-conference__hero-actions" variants={fadeInUp}>
              <a
                href="#register"
                className="heartbeat-conference__hero-btn heartbeat-conference__hero-btn--primary"
                onClick={(event) => handleSectionLink(event, 'register')}
              >
                Join the waiting list
              </a>
              <a
                href="#promo-video"
                className="heartbeat-conference__hero-btn heartbeat-conference__hero-btn--secondary"
                onClick={(event) => handleSectionLink(event, 'promo-video')}
              >
                Watch Promo
              </a>
            </motion.div>

            <motion.div
              className="heartbeat-conference__meta-grid"
              aria-label="Heartbeat conference highlights"
              variants={fadeInUp}
            >
              <div className="heartbeat-conference__meta-card">
                <span className="heartbeat-conference__meta-label">Host</span>
                <span className="heartbeat-conference__meta-value">Ps Tyneal van der Westhuizen</span>
              </div>
              <div className="heartbeat-conference__meta-card">
                <span className="heartbeat-conference__meta-label">Guest Speakers</span>
                <span className="heartbeat-conference__meta-value heartbeat-conference__meta-value--stacked">
                  Dr Pearl Kupe
                  <span>Ps Lillian van der Westhuizen</span>
                </span>
              </div>
              <div className="heartbeat-conference__meta-card">
                <span className="heartbeat-conference__meta-label">Times</span>
                <span className="heartbeat-conference__meta-value">Fri 7:00 PM · Sat 9:00 AM - 1:00 PM</span>
              </div>
              <div className="heartbeat-conference__meta-card heartbeat-conference__meta-card--soft">
                <span className="heartbeat-conference__meta-label">Admission</span>
                <span className="heartbeat-conference__meta-value">Free — registration required</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="heartbeat-conference__hero-stage"
            initial={{ opacity: 0, y: 28, rotate: -2 }}
            animate={
              isPageReady
                ? { opacity: 1, y: 0, rotate: 0 }
                : { opacity: 0, y: 28, rotate: -2 }
            }
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="heartbeat-conference__poster-frame">
              <div className="heartbeat-conference__poster-image-wrap">
                <Image
                  src={HEARTBEAT_HERO_IMAGE}
                  alt={HEARTBEAT_POSTER_ALT}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="heartbeat-conference__poster-image"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.section
        id="promo-video"
        className="heartbeat-conference__video-section"
        aria-labelledby="video-section-title"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={scrollRevealViewport}
      >
        <div className="container">
          <div className="heartbeat-conference__video-inner">
            <div className="heartbeat-conference__section-header">
              <p className="heartbeat-conference__section-eyebrow">Watch the Promo</p>
              <h2 id="video-section-title" className="heartbeat-conference__section-title">
                Catch the Heartbeat
              </h2>
              <p className="heartbeat-conference__section-lead">
                Get a glimpse of what God is doing in this season and prepare your heart for an unforgettable weekend.
              </p>
            </div>

            <motion.div
              className="heartbeat-conference__video-player-wrap"
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={scrollRevealViewport}
              transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            >
              <HeartbeatPromoVideo
                videoId={HEARTBEAT_PROMO_VIDEO_ID}
                posterImage={HEARTBEAT_HERO_IMAGE}
                posterAlt={HEARTBEAT_POSTER_ALT}
              />
            </motion.div>

            <motion.div
              className="heartbeat-conference__inline-cta"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={scrollRevealViewport}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            >
              <p className="heartbeat-conference__inline-cta-text">Ready to join us in August?</p>
              {/* Register button removed per request */}
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="schedule"
        className="heartbeat-conference__schedule-section"
        aria-labelledby="schedule-section-title"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={scrollRevealViewport}
      >
        <div className="container">
          <div className="heartbeat-conference__schedule-grid">
            <motion.div className="heartbeat-conference__schedule-intro" variants={fadeInLeft}>
              <p className="heartbeat-conference__section-eyebrow">Gathering Times</p>
              <h2 id="schedule-section-title" className="heartbeat-conference__section-title">
                The Conference Schedule
              </h2>
              <p className="heartbeat-conference__schedule-text">
                We have intentionally structured these two days to allow room for deep worship, life-giving teaching,
                and personal ministry. Clear your calendar and join us for every session.
              </p>
              <div className="heartbeat-conference__schedule-note">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="heartbeat-conference__note-icon"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span>
                  We recommend arriving a few minutes early so you can get settled before each session begins.
                </span>
              </div>
            </motion.div>

            <motion.div className="heartbeat-conference__timeline" variants={fadeInRight}>
              <div className="heartbeat-conference__timeline-day">
                <div className="heartbeat-conference__timeline-day-header">
                  <div className="heartbeat-conference__day-badge">Day 1</div>
                  <h3 className="heartbeat-conference__day-title">Friday, 28 August 2026</h3>
                </div>
                <motion.div
                  className="heartbeat-conference__timeline-events"
                  variants={timelineStagger}
                  initial="initial"
                  whileInView="animate"
                  viewport={scrollRevealViewport}
                >
                  <motion.div className="heartbeat-conference__timeline-item" variants={timelineItemVariants}>
                    <span className="heartbeat-conference__time">7:00 PM</span>
                    <div className="heartbeat-conference__event-details">
                      <h4 className="heartbeat-conference__event-title">Friday Evening Session</h4>
                      <p className="heartbeat-conference__event-desc">
                        Join us at NBCFC for worship, teaching, and an opening night together.
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <div className="heartbeat-conference__timeline-day">
                <div className="heartbeat-conference__timeline-day-header">
                  <div className="heartbeat-conference__day-badge">Day 2</div>
                  <h3 className="heartbeat-conference__day-title">Saturday, 29 August 2026</h3>
                </div>
                <motion.div
                  className="heartbeat-conference__timeline-events"
                  variants={timelineStagger}
                  initial="initial"
                  whileInView="animate"
                  viewport={scrollRevealViewport}
                >
                  <motion.div className="heartbeat-conference__timeline-item" variants={timelineItemVariants}>
                    <span className="heartbeat-conference__time">9:00 AM - 1:00 PM</span>
                    <div className="heartbeat-conference__event-details">
                      <h4 className="heartbeat-conference__event-title">Saturday Morning Session</h4>
                      <p className="heartbeat-conference__event-desc">
                        Return for a morning of worship, ministry, and encouragement as we close the conference together.
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="register"
        className="heartbeat-conference__register-section"
        aria-labelledby="register-section-title"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={scrollRevealViewport}
      >
        <div className="container">
          <motion.div
            className="heartbeat-conference__register-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={scrollRevealViewport}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="heartbeat-conference__register-content">
              <span className="heartbeat-conference__register-eyebrow">Secure Your Spot</span>
              <h2 id="register-section-title" className="heartbeat-conference__register-title">
                Admission is Free.
                <br />
                Registration is Required.
              </h2>
              <p className="heartbeat-conference__register-lead">
                Tickets are currently sold out on Quicket, but you can still join the waiting list now.
                Fill the form below and we will contact you from admin@nbcfc.org.za if space becomes available.
              </p>
              <div className="heartbeat-conference__register-actions">
                <button
                  type="button"
                  className="heartbeat-conference__register-btn"
                  onClick={openModal}
                >
                  <span>Join the waiting list</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="heartbeat-conference__btn-arrow"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
              <p className="heartbeat-conference__register-note">
                This form is for the waiting list only. We will email you from admin@nbcfc.org.za if a space opens.
              </p>
              <p className="heartbeat-conference__register-contact">
                Questions? Email{' '}
                <a href="mailto:admin@nbcfc.org.za">admin@nbcfc.org.za</a> or{' '}
                <Link href="/contact">contact NBCFC</Link>.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {isModalOpen && (
        <div className="heartbeat-conference__modal-overlay" onClick={closeModal}>
          <div
            className="heartbeat-conference__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="heartbeat-conference-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="heartbeat-conference__modal-close"
              onClick={closeModal}
              aria-label="Close waiting list form"
            >
              ×
            </button>
            <h2 id="heartbeat-conference-modal-title">Join the waiting list</h2>
            <p>Complete this waiting list form and we will reach out from admin@nbcfc.org.za if space opens.</p>
            <form className="heartbeat-conference__modal-form" onSubmit={handleModalSubmit}>
              <div className="heartbeat-conference__modal-row">
                <label htmlFor="modal-firstName">Name *</label>
                <input
                  id="modal-firstName"
                  name="firstName"
                  type="text"
                  value={modalForm.firstName}
                  onChange={handleModalChange}
                  required
                />
              </div>
              <div className="heartbeat-conference__modal-row">
                <label htmlFor="modal-surname">Surname *</label>
                <input
                  id="modal-surname"
                  name="surname"
                  type="text"
                  value={modalForm.surname}
                  onChange={handleModalChange}
                  required
                />
              </div>
              <div className="heartbeat-conference__modal-row">
                <label htmlFor="modal-email">Email *</label>
                <input
                  id="modal-email"
                  name="email"
                  type="email"
                  value={modalForm.email}
                  onChange={handleModalChange}
                  required
                />
              </div>
              <div className="heartbeat-conference__modal-row">
                <label htmlFor="modal-phone">Cellphone Number *</label>
                <input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  value={modalForm.phone}
                  onChange={handleModalChange}
                  required
                />
              </div>
              {modalStatus.message && (
                <div className={`heartbeat-conference__modal-status heartbeat-conference__modal-status--${modalStatus.type}`}>
                  {modalStatus.message}
                </div>
              )}
              <button type="submit" className="heartbeat-conference__modal-submit" disabled={modalSubmitting}>
                {modalSubmitting ? 'Sending…' : 'Send request'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
