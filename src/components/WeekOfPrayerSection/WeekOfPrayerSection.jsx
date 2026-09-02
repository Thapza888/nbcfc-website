// Week of Prayer Schedule section — self-contained component.
// Extracted from the Resources page, now rendered on the Events page after Upcoming Events.
'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import './WeekOfPrayerSection.css';

const fadeInUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const staggerChildren = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const cardReveal = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function WeekOfPrayerSection() {
  // Morning Prayer registration
  const [showPrayerModal, setShowPrayerModal] = useState(false);
  const [prayerStatus, setPrayerStatus] = useState('idle'); // idle | submitting | success | error
  const [prayerError, setPrayerError] = useState('');
  const [zoomLinks, setZoomLinks] = useState([]);
  const [prayerForm, setPrayerForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    cellphone: '',
    website: '', // honeypot
  });

  // Lock body scroll while the registration modal is open
  useEffect(() => {
    document.body.style.overflow = showPrayerModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showPrayerModal]);

  // Esc closes the registration modal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (showPrayerModal) setShowPrayerModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showPrayerModal]);

  const openPrayerModal = useCallback(() => {
    setPrayerForm({ firstName: '', lastName: '', email: '', cellphone: '', website: '' });
    setPrayerStatus('idle');
    setPrayerError('');
    setZoomLinks([]);
    setShowPrayerModal(true);
  }, []);

  const closePrayerModal = useCallback(() => {
    setShowPrayerModal(false);
    // Reset after the exit animation finishes so the next open starts clean.
    setTimeout(() => {
      setPrayerStatus('idle');
      setPrayerError('');
      setZoomLinks([]);
    }, 300);
  }, []);

  const handlePrayerChange = useCallback((e) => {
    const { name, value } = e.target;
    setPrayerForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handlePrayerSubmit = useCallback(async (e) => {
    e.preventDefault();
    setPrayerError('');
    setPrayerStatus('submitting');

    try {
      const res = await fetch('/api/prayer-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prayerForm),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setPrayerError(data?.error || 'Something went wrong. Please try again.');
        setPrayerStatus('error');
        return;
      }

      setZoomLinks(Array.isArray(data.zoomLinks) ? data.zoomLinks : []);
      setPrayerStatus('success');
    } catch {
      setPrayerError('Network error. Please check your connection and try again.');
      setPrayerStatus('error');
    }
  }, [prayerForm]);

  return (
    <>
      {/* ═══ WEEK OF PRAYER SCHEDULE ═══ */}
      <section id="week-of-prayer" className="res-prayer" aria-labelledby="res-prayer-heading" style={{ scrollMarginTop: '90px' }}>
        <div className="res-prayer__banner">
          <img
            src="/wop-banner.png"
            alt="Week of Prayer"
            className="res-prayer__banner-img"
            loading="lazy"
          />
        </div>
        <div className="res-prayer__wrap">
          <motion.div
            className="res-prayer__header"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 id="res-prayer-heading" className="res-prayer__title">Week of Prayer Schedule</h2>
            <p className="res-prayer__dates">14–19 September</p>
          </motion.div>

          <motion.div
            className="res-prayer__cards"
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Morning Prayer — Zoom */}
            <article className="res-prayer__card">
              <div className="res-prayer__card-body">
                <h3 className="res-prayer__card-title">Morning Prayer</h3>
                <div className="res-prayer__card-pill">
                  <span className="res-prayer__card-pill-day">Monday to Friday</span>
                  <span className="res-prayer__card-pill-time">06:30 AM – 07:00 AM</span>
                </div>
                <p className="res-prayer__card-note">
                  Registration is required so we can send the Zoom details directly to those attending.
                </p>
                <button
                  type="button"
                  className="res-prayer__card-cta"
                  aria-label="Register for Morning Prayer on Zoom"
                  onClick={openPrayerModal}
                >
                  Register <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>
              <div
                className="res-prayer__card-media"
                style={{ backgroundImage: "url('/wop-morning.gif')" }}
                aria-hidden="true"
              >
                <video
                  className="res-prayer__card-video"
                  src="/wop-morning.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </div>
            </article>

            {/* Wednesday Evening — Prayer Rally */}
            <article className="res-prayer__card">
              <div className="res-prayer__card-body">
                <h3 className="res-prayer__card-title">Prayer Rally</h3>
                <div className="res-prayer__card-pill">
                  <span className="res-prayer__card-pill-day">Wednesday Evening</span>
                  <span className="res-prayer__card-pill-time">07:00 PM</span>
                </div>
                <p className="res-prayer__card-note">
                  Gather with us in person for a night of corporate prayer.
                </p>
                <p className="res-prayer__card-address">
                  <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                  5 Huckleberry Road, Freeway Park, Boksburg, 1459, South Africa
                </p>
              </div>
              <div
                className="res-prayer__card-media"
                style={{ backgroundImage: "url('/wop-rally.gif')" }}
                aria-hidden="true"
              >
                <video
                  className="res-prayer__card-video"
                  src="/wop-rally.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </div>
            </article>

            {/* Saturday Morning — Men's Prayer & Breakfast */}
            <article className="res-prayer__card">
              <div className="res-prayer__card-body">
                <h3 className="res-prayer__card-title">Men's Prayer &amp; Breakfast</h3>
                <div className="res-prayer__card-pill">
                  <span className="res-prayer__card-pill-day">Saturday Morning</span>
                  <span className="res-prayer__card-pill-time">08:00 AM</span>
                </div>
                <p className="res-prayer__card-note">
                  Light breakfast snacks, coffee, and fellowship: 08:00 AM – 08:30 AM.
                  Prayer and devotional word: 08:30 AM – 09:30 AM.
                </p>
                <p className="res-prayer__card-address">
                  <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                  5 Huckleberry Road, Freeway Park, Boksburg, 1459, South Africa
                </p>
                <a
                  href="https://forms.cloud.microsoft/pages/responsepage.aspx?id=qwciFJArS0uKbHgkJ4xjR58RQVtWu3pIqmseB_gsX51UMjlLMVFHNDIxVEVLQ1ZINVJPVVRZOTBVMC4u&route=shorturl"
                  className="res-prayer__card-cta"
                  aria-label="Register for Men's Prayer & Breakfast"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
                </a>
              </div>
              <div
                className="res-prayer__card-media"
                style={{ backgroundImage: "url('/wop-mens.gif')" }}
                aria-hidden="true"
              >
                <video
                  className="res-prayer__card-video"
                  src="/wop-mens.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </div>
            </article>
          </motion.div>
        </div>
      </section>

      {/* ═══ WEEK OF PRAYER — MORNING PRAYER REGISTRATION MODAL ═══ */}
      <AnimatePresence>
        {showPrayerModal && (
          <motion.div
            className="prayer-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="prayer-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closePrayerModal}
          >
            <motion.div
              className="prayer-modal__card"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="prayer-modal__close"
                aria-label="Close registration"
                onClick={closePrayerModal}
              >
                <X size={20} strokeWidth={2} />
              </button>

              {prayerStatus === 'success' ? (
                /* ── Success: Zoom details sent by email ── */
                <div className="prayer-modal__success">
                  <span className="prayer-modal__success-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="M22 4 12 14.01l-3-3" /></svg>
                  </span>
                  <h3 id="prayer-modal-title" className="prayer-modal__success-title">You're registered!</h3>
                  <p className="prayer-modal__success-text">
                    Thank you for registering for Morning Prayer. Your Zoom details have been
                    emailed to <strong>{prayerForm.email}</strong> — please check your inbox.
                  </p>
                  <p className="prayer-modal__zoom-pending">
                    If you don't see the email, check your spam or junk folder.
                  </p>

                  <button
                    type="button"
                    className="prayer-modal__done"
                    onClick={closePrayerModal}
                  >
                    Done
                  </button>
                </div>
              ) : (
                /* ── Form ── */
                <div className="prayer-modal__form-wrap">
                  <span className="prayer-modal__eyebrow">Morning Prayer · Online via Zoom</span>
                  <h3 id="prayer-modal-title" className="prayer-modal__title">Register</h3>
                  <p className="prayer-modal__sub">
                    Enter your details below. The Zoom link will appear right here after you register.
                  </p>

                  <form className="prayer-modal__form" onSubmit={handlePrayerSubmit} noValidate>
                    <div className="prayer-modal__row">
                      <div className="prayer-modal__field">
                        <label htmlFor="prayer-firstName">Name</label>
                        <input
                          id="prayer-firstName"
                          name="firstName"
                          type="text"
                          autoComplete="given-name"
                          placeholder="Your name"
                          value={prayerForm.firstName}
                          onChange={handlePrayerChange}
                          required
                        />
                      </div>
                      <div className="prayer-modal__field">
                        <label htmlFor="prayer-lastName">Surname</label>
                        <input
                          id="prayer-lastName"
                          name="lastName"
                          type="text"
                          autoComplete="family-name"
                          placeholder="Your surname"
                          value={prayerForm.lastName}
                          onChange={handlePrayerChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="prayer-modal__field">
                      <label htmlFor="prayer-email">Email</label>
                      <input
                        id="prayer-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={prayerForm.email}
                        onChange={handlePrayerChange}
                        required
                      />
                    </div>

                    <div className="prayer-modal__field">
                      <label htmlFor="prayer-cellphone">Cellphone</label>
                      <input
                        id="prayer-cellphone"
                        name="cellphone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="071 234 5678"
                        value={prayerForm.cellphone}
                        onChange={handlePrayerChange}
                        required
                      />
                    </div>

                    {/* Honeypot — hidden from humans, traps bots */}
                    <div className="prayer-modal__honeypot" aria-hidden="true">
                      <label htmlFor="prayer-website">Website</label>
                      <input
                        id="prayer-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={prayerForm.website}
                        onChange={handlePrayerChange}
                      />
                    </div>

                    {prayerStatus === 'error' && (
                      <p className="prayer-modal__error" role="alert">{prayerError}</p>
                    )}

                    <button
                      type="submit"
                      className="prayer-modal__submit"
                      disabled={prayerStatus === 'submitting'}
                    >
                      {prayerStatus === 'submitting' ? 'Registering…' : 'Register'}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
