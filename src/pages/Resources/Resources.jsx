'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Clock, User, X, Youtube } from 'lucide-react';
import LatestMessage from '../../components/LatestMessage/LatestMessage';
import { evangelizeVideos, youtubeThumbnail } from '../../data/evangelizeVideos';
import './Resources.css';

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

/* ─── Scheduled release card ─── */
function ScheduledCard({ releaseDate, pdfPath, title, description, downloadLabel, onMouseMove, onMouseLeave, thumbnail, thumbPosition = 'center', thumbAspect }) {
  const [isReleased, setIsReleased] = useState(false);

  useEffect(() => {
    const check = () => setIsReleased(Date.now() >= releaseDate.getTime());
    check();
    const timer = setInterval(check, 60000); // re-check every minute
    return () => clearInterval(timer);
  }, [releaseDate]);

  const day = releaseDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const time = releaseDate.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true });

  return (
    <motion.div
      className="res-card"
      variants={cardReveal}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {thumbnail ? (
        <div className="res-card__thumb" style={thumbAspect ? { aspectRatio: thumbAspect } : undefined}>
          <img
            src={thumbnail}
            alt=""
            className="res-card__thumb-img"
            style={{ objectPosition: thumbPosition }}
            loading="lazy"
            width={640}
            height={360}
          />
          <div className="res-card__thumb-shade" aria-hidden="true" />
          <div className="res-card__thumb-badge">
            <svg className="res-card__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>
          </div>
        </div>
      ) : (
        <div className="res-card__top">
          <div className="res-card__dot" />
          <svg className="res-card__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>
        </div>
      )}
      <div className="res-card__body">
        {isReleased ? (
          <>
            <h3 className="res-card__title">{title}</h3>
            <p className="res-card__desc">{description}</p>
            <a href={pdfPath} className="res-card__link" download>
              {downloadLabel}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </>
        ) : (
          <>
            <div className="res-card__scheduled">
              <svg className="res-card__clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <p className="res-card__scheduled-label">FIND NOTES ON SUNDAY</p>
              <p className="res-card__scheduled-date">{day} — {time}</p>
            </div>
            <button className="res-card__link res-card__link--locked" disabled>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
              Available {day}
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}

const HERO_BG = 'https://res.cloudinary.com/drto6ifro/image/upload/v1784443594/742215293_27751653101190744_4317350788617782987_n_pmpvvx.jpg';

export default function Resources() {
  const [mounted, setMounted] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [activeEvangelizeVideo, setActiveEvangelizeVideo] = useState(null);

  // Week of Prayer — Morning Prayer registration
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

  // Ref to the "How to Evangelize" section so we can scroll to it from elsewhere.
  const evangelizeRef = useRef(null);

  // Resource cards — filter tags (derived from existing content).
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    document.body.style.overflow = (showImageModal || showVideoModal || activeEvangelizeVideo || showPrayerModal) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showImageModal, showVideoModal, activeEvangelizeVideo, showPrayerModal]);

  // Esc closes whichever modal is open
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (showPrayerModal) setShowPrayerModal(false);
      else if (activeEvangelizeVideo) setActiveEvangelizeVideo(null);
      else if (showVideoModal) setShowVideoModal(false);
      else if (showImageModal) setShowImageModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEvangelizeVideo, showImageModal, showVideoModal, showPrayerModal]);

  const handleSaveImage = useCallback(() => {
    const a = document.createElement('a');
    a.href = '/you%20are%20invited.jpg';
    a.download = 'you are invited.jpg';
    a.click();
  }, []);

  const handleSaveVideo = useCallback(() => {
    const a = document.createElement('a');
    a.href = '/New%20Invite%20Video.mp4';
    a.download = 'New Invite Video.mp4';
    a.click();
  }, []);

  // ── Week of Prayer — Morning Prayer registration ──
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

  // Copy a Zoom link to the clipboard, with a brief "Copied!" confirmation.
  const [copiedLink, setCopiedLink] = useState(null);
  const copyTimerRef = useRef(null);

  const handleCopyZoomLink = useCallback(async (link) => {
    // Visual feedback first — always shows, even if clipboard access is blocked.
    setCopiedLink(link.label);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedLink(null), 2000);

    try {
      await navigator.clipboard.writeText(link.url);
    } catch {
      try {
        // Fallback for older browsers / non-secure contexts.
        const el = document.createElement('textarea');
        el.value = link.url;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      } catch {
        // Clipboard unavailable entirely — the visible URL + Join button still help.
      }
    }
  }, []);

  // Clear the timer on unmount.
  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  // Smooth-scroll the user from the Soul Winning card down to the video section.
  const scrollToEvangelize = useCallback(() => {
    evangelizeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // 3D tilt + mouse spotlight for cards
  const handleCardMouseMove = useCallback((e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = -((y - centerY) / centerY) * 6;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  }, []);

  const handleCardMouseLeave = useCallback((e) => {
    const card = e.currentTarget;
    card.style.transform = '';
  }, []);

  // Modal mouse tilt
  const handleModalMouseMove = useCallback((e) => {
    const modal = e.currentTarget;
    const rect = modal.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 3;
    const rotateX = -((y - centerY) / centerY) * 3;
    modal.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }, []);

  const handleModalMouseLeave = useCallback((e) => {
    e.currentTarget.style.transform = '';
  }, []);

  const content = (
    <div className="resources-page">

      {/* ═══ HERO ═══ */}
      <section className="res-hero">
        <div className="res-hero__img" style={{ backgroundImage: `url(${HERO_BG})` }} aria-hidden="true" />
        <div className="res-hero__shade" aria-hidden="true" />
        <div className="res-hero__cell">
          <h1 className="res-hero__title">Resources</h1>
          <p className="res-hero__sub">Tools, guides, and content to help you grow in your faith and navigate your journey with Christ.</p>
        </div>
      </section>

      {/* ═══ LATEST MESSAGE — FEATURED ═══ */}
      <LatestMessage />

      {/* ═══ CARDS ═══ */}
      <section className="res-cards">
        <div className="res-cards__wrap">
          <motion.div
            className="res-cards__header"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="res-cards__title">Make an eternal impact</h2>
            <p className="res-cards__subtitle">Equip yourself with tools and content designed to shape your gospel and deepen your walk with God.</p>
          </motion.div>

          {/* Filter pills — browse by topic */}
          <motion.div
            className="res-cards__filters"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            role="group"
            aria-label="Filter resources by topic"
          >
            {['All', 'Sermon Notes', 'Evangelism', 'Invites'].map((filter) => (
              <button
                key={filter}
                type="button"
                className={`res-cards__filter${activeFilter === filter ? ' res-cards__filter--active' : ''}`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </motion.div>

          <motion.div className="res-cards__grid" variants={staggerChildren} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.1 }}>

            {/* Sermon Notes — The Key to a Victorious Life — Part 2 — Scheduled Release */}
            {(activeFilter === 'All' || activeFilter === 'Sermon Notes') && (
            <ScheduledCard
              releaseDate={new Date('2026-08-30T07:00:00')}
              pdfPath="/The%20Key%20to%20a%20Victorious%20Life%20-%20Part%203.pdf"
              title="The Key to a Victorious Life Part 3"
              description="Continue the journey — go deeper into the victory Jesus purchased for you, with discussion questions for your small group."
              downloadLabel="Download discussion guide"
              thumbnail="https://res.cloudinary.com/dsl64np2w/image/upload/v1787834868/tinywow_WhatsApp_Image_2026-08-27_at_09.14.02_91494899_pmyq8m.png"
              thumbPosition="center 52%"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            />
            )}

            {/* Soul Winning Script */}
            {(activeFilter === 'All' || activeFilter === 'Evangelism') && (
            <motion.div
              className="res-card"
              variants={cardReveal}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="res-card__thumb">
                <img
                  src="https://res.cloudinary.com/dsl64np2w/image/upload/v1787830998/702305776_1368782115274517_6735185517877019673_n_zalhvn.jpg"
                  alt=""
                  className="res-card__thumb-img"
                  style={{ objectPosition: 'center 55%' }}
                  loading="lazy"
                  width={640}
                  height={360}
                />
                <div className="res-card__thumb-shade" aria-hidden="true" />
                <div className="res-card__thumb-badge">
                  <svg className="res-card__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
                </div>
              </div>
              <div className="res-card__body">
                <h3 className="res-card__title">Soul Winning Script</h3>
                <p className="res-card__desc">A simple, Spirit-led guide to confidently share the gospel in everyday conversations and outreach.</p>
                <a href="/Soul%20winning%20script.pdf" className="res-card__link" download>
                  Get the Script
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
                <button
                  type="button"
                  className="res-card__secondary"
                  onClick={scrollToEvangelize}
                >
                  <Play size={13} fill="currentColor" />
                  Watch How to Evangelize
                </button>
              </div>
            </motion.div>
            )}

            {/* Digital Invites */}
            {(activeFilter === 'All' || activeFilter === 'Invites') && (
            <motion.div
              className="res-card"
              variants={cardReveal}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="res-card__thumb">
                <img
                  src="/you%20are%20invited.jpg"
                  alt=""
                  className="res-card__thumb-img"
                  style={{ objectPosition: 'center 35%' }}
                  loading="lazy"
                  width={640}
                  height={360}
                />
                <div className="res-card__thumb-shade" aria-hidden="true" />
                <div className="res-card__thumb-badge">
                  <svg className="res-card__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                </div>
              </div>
              <div className="res-card__body">
                <h3 className="res-card__title">Digital Invites</h3>
                <p className="res-card__desc">Share a welcome video or beautiful invite card with friends and family.</p>
                <div className="res-card__btns">
                  <button type="button" className="res-card__btn" onClick={() => setShowImageModal(true)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    Invite Card
                  </button>
                  <button type="button" className="res-card__btn res-card__btn--solid" onClick={() => setShowVideoModal(true)}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    Watch Video
                  </button>
                </div>
              </div>
            </motion.div>
            )}

          </motion.div>
        </div>
      </section>

      {/* ═══ WEEK OF PRAYER SCHEDULE ═══ — hidden for now (Thapza, 2026-08-27) */}
      {false && (
      <section className="res-prayer" aria-labelledby="res-prayer-heading">
        <div className="res-prayer__wrap">
          <motion.div
            className="res-prayer__header"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <span className="res-prayer__eyebrow">Pray First</span>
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
              <span className="res-prayer__card-day">Monday to Friday</span>
              <h3 className="res-prayer__card-title">Morning Prayer</h3>
              <div className="res-prayer__card-time">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                06:30 AM – 07:00 AM
              </div>
              <span className="res-prayer__card-mode res-prayer__card-mode--online">Online via Zoom</span>
              <p className="res-prayer__card-note">
                Registration is required so we can send the Zoom details directly to those attending.
              </p>
              <button
                type="button"
                className="res-prayer__card-btn"
                aria-label="Register for Morning Prayer on Zoom"
                onClick={openPrayerModal}
              >
                Register
              </button>
            </article>

            {/* Wednesday Evening — Prayer Rally */}
            <article className="res-prayer__card">
              <span className="res-prayer__card-day">Wednesday Evening</span>
              <h3 className="res-prayer__card-title">Prayer Rally</h3>
              <div className="res-prayer__card-time">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                07:00 PM
              </div>
              <span className="res-prayer__card-mode res-prayer__card-mode--person">In Person</span>
              <p className="res-prayer__card-note">
                Gather with us in person for a night of corporate prayer.
              </p>
            </article>

            {/* Saturday Morning — Men's Prayer & Breakfast */}
            <article className="res-prayer__card">
              <span className="res-prayer__card-day">Saturday Morning</span>
              <h3 className="res-prayer__card-title">Men's Prayer &amp; Breakfast</h3>
              <div className="res-prayer__card-time">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                08:00 AM
              </div>
              <span className="res-prayer__card-mode res-prayer__card-mode--person">In Person Only</span>
              <p className="res-prayer__card-note">
                Light breakfast snacks, coffee, and fellowship: 08:00 AM – 08:30 AM.
                Prayer and devotional word: 08:30 AM – 09:30 AM.
              </p>
            </article>
          </motion.div>
        </div>
      </section>
      )}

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
                /* ── Success: Zoom links popup ── */
                <div className="prayer-modal__success">
                  <span className="prayer-modal__success-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="M22 4 12 14.01l-3-3" /></svg>
                  </span>
                  <h3 id="prayer-modal-title" className="prayer-modal__success-title">You're registered!</h3>
                  <p className="prayer-modal__success-text">
                    Thank you for registering for Morning Prayer. Here are your Zoom details:
                  </p>

                  <div className="prayer-modal__zoom">
                    {zoomLinks.length > 0 ? (
                      zoomLinks.map((link, i) => (
                        <div key={i} className="prayer-modal__zoom-card">
                          <div className="prayer-modal__zoom-card-body">
                            <span className="prayer-modal__zoom-label">{link.label}</span>
                            <span className="prayer-modal__zoom-time">
                              {link.meetingId ? `Meeting ID: ${link.meetingId} · ${link.time}` : link.time}
                            </span>
                            <span className="prayer-modal__zoom-url">{link.url}</span>
                          </div>
                          <div className="prayer-modal__zoom-actions">
                            <button
                              type="button"
                              className="prayer-modal__copy-btn"
                              aria-label={`Copy ${link.label} link`}
                              onClick={() => handleCopyZoomLink(link)}
                            >
                              {copiedLink === link.label ? (
                                <span className="prayer-modal__copy-copied">Copied!</span>
                              ) : (
                                <>
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                                  Copy
                                </>
                              )}
                            </button>
                            <a
                              className="prayer-modal__zoom-open"
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Join Zoom
                            </a>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="prayer-modal__zoom-pending">
                        Zoom details will be emailed to you shortly. Watch your inbox.
                      </p>
                    )}
                  </div>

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

      {/* ═══ HOW TO EVANGELIZE ═══ */}
      <section ref={evangelizeRef} className="res-evangelize">
        <div className="res-evangelize__wrap">
          <motion.div
            className="res-evangelize__header"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="res-evangelize__title">How to Evangelize</h2>
            <p className="res-evangelize__subtitle">Watch these practical guides to help you share your faith with confidence and love.</p>
          </motion.div>

          <motion.div
            className="res-vgrid"
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            {evangelizeVideos.map((video) => (
              <motion.button
                key={video.id}
                type="button"
                className="res-vcard"
                variants={cardReveal}
                onClick={() => video.youtubeId && setActiveEvangelizeVideo(video)}
                aria-label={`Play ${video.title}`}
                disabled={!video.youtubeId}
              >
                <div className="res-vcard__media">
                  {video.youtubeId ? (
                    <img
                      src={youtubeThumbnail(video.youtubeId, 'hq')}
                      alt={video.title}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = youtubeThumbnail(video.youtubeId, 'mq'); }}
                    />
                  ) : (
                    <div className="res-vcard__placeholder">
                      <Play size={40} />
                    </div>
                  )}

                  <span className="res-vcard__play" aria-hidden="true">
                    <Play size={20} fill="currentColor" />
                  </span>

                  {video.duration && (
                    <span className="res-vcard__duration">
                      <Clock size={11} /> {video.duration}
                    </span>
                  )}
                </div>

                <div className="res-vcard__body">
                  <h3 className="res-vcard__title">{video.title}</h3>
                  {video.description && (
                    <p className="res-vcard__desc">{video.description}</p>
                  )}
                  {video.speaker && (
                    <span className="res-vcard__speaker">
                      <User size={12} /> {video.speaker}
                    </span>
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ MODALS ═══ */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            className="res-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowImageModal(false)}
          >
            <motion.div
              className="res-popup"
              initial={{ opacity: 0, scale: 0.7, rotateX: 25, y: 60 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280, mass: 0.8 }}
              onClick={e => e.stopPropagation()}
              onMouseMove={handleModalMouseMove}
              onMouseLeave={handleModalMouseLeave}
            >
              <span className="res-popup__corner res-popup__corner--tl" aria-hidden="true" />
              <span className="res-popup__corner res-popup__corner--tr" aria-hidden="true" />
              <span className="res-popup__corner res-popup__corner--bl" aria-hidden="true" />
              <span className="res-popup__corner res-popup__corner--br" aria-hidden="true" />
              <button className="res-popup__x" onClick={() => setShowImageModal(false)} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
              </button>
              <div className="res-popup__top">
                <div className="res-popup__top-ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
                <div>
                  <h4 className="res-popup__heading">Invite Card</h4>
                  <p className="res-popup__hint">A beautiful digital invite ready to share</p>
                </div>
              </div>
              <div className="res-popup__media">
                <img src="/you%20are%20invited.jpg" alt="Invite Card" />
              </div>
              <div className="res-popup__bar">
                <button className="res-popup__btn res-popup__btn--fill" onClick={handleSaveImage}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
                  Save Image
                </button>
                <button className="res-popup__btn res-popup__btn--ghost" onClick={() => setShowImageModal(false)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            className="res-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVideoModal(false)}
          >
            <motion.div
              className="res-popup res-popup--wide"
              initial={{ opacity: 0, scale: 0.7, rotateX: 25, y: 60 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280, mass: 0.8 }}
              onClick={e => e.stopPropagation()}
              onMouseMove={handleModalMouseMove}
              onMouseLeave={handleModalMouseLeave}
            >
              <span className="res-popup__corner res-popup__corner--tl" aria-hidden="true" />
              <span className="res-popup__corner res-popup__corner--tr" aria-hidden="true" />
              <span className="res-popup__corner res-popup__corner--bl" aria-hidden="true" />
              <span className="res-popup__corner res-popup__corner--br" aria-hidden="true" />
              <button className="res-popup__x" onClick={() => setShowVideoModal(false)} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
              </button>
              <div className="res-popup__top">
                <div className="res-popup__top-ico res-popup__top-ico--video">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div>
                  <h4 className="res-popup__heading">Video Invite</h4>
                  <p className="res-popup__hint">A short welcome to share with friends & family</p>
                </div>
              </div>
              <div className="res-popup__media">
                <video src="/New%20Invite%20Video.mp4" controls autoPlay />
              </div>
              <div className="res-popup__bar">
                <button className="res-popup__btn res-popup__btn--fill" onClick={handleSaveVideo}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
                  Save Video
                </button>
                <button className="res-popup__btn res-popup__btn--ghost" onClick={() => setShowVideoModal(false)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ EVANGELIZE VIDEO MODAL ═══ */}
      <AnimatePresence>
        {activeEvangelizeVideo && (
          <motion.div
            className="res-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEvangelizeVideo(null)}
          >
            <motion.div
              className="res-player"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="res-player__close"
                onClick={() => setActiveEvangelizeVideo(null)}
                aria-label="Close video"
              >
                <X size={20} />
              </button>
              <div className="res-player__frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeEvangelizeVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeEvangelizeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="res-player__info">
                <h3 className="res-player__title">{activeEvangelizeVideo.title}</h3>
                {activeEvangelizeVideo.description && (
                  <p className="res-player__desc">{activeEvangelizeVideo.description}</p>
                )}
                <a
                  className="res-player__yt"
                  href={`https://www.youtube.com/watch?v=${activeEvangelizeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube size={16} /> Watch on YouTube
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );

  if (!mounted) return content;
  return (
    <motion.div variants={fadeInUp} initial="initial" animate="animate">
      {content}
    </motion.div>
  );
}
