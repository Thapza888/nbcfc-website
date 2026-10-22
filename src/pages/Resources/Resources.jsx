'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
/* Aliased: this file also uses the global `Image` constructor for thumbnail
   preloading (useBestThumbnail). A bare `import Image` shadows it. */
import NextImage from 'next/image';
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

/* The 3D tilt writes an inline transform, which beats any CSS rule — so it
   cannot be switched off from a media query. Gate it here instead: pointer
   devices only, and never under reduced-motion. Touch and reduced-motion
   users get the plain CSS lift from the stylesheet. */
function canTilt() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/* ─── Scheduled release card ─── */
function ScheduledCard({ releaseDate, pdfPath, title, description, downloadLabel, onMouseMove, onMouseLeave, thumbnail, thumbPosition = 'center', thumbAspect }) {
  // Work out the real answer immediately instead of always starting locked.
  // Starting at `false` meant a guide that had already been released still
  // showed "FIND NOTES ON SUNDAY" until the page finished loading.
  const [isReleased, setIsReleased] = useState(() => Date.now() >= releaseDate.getTime());

  useEffect(() => {
    const check = () => setIsReleased(Date.now() >= releaseDate.getTime());
    check();
    const timer = setInterval(check, 60000); // re-check every minute
    return () => clearInterval(timer);
  }, [releaseDate]);

  // Pin the schedule to SAST. Without an explicit zone these format in the
  // runtime's zone, and Vercel builds in UTC — so the static HTML said
  // "5:00 am" while a South African browser corrected it to "7:00 am" on
  // hydration. That is a flash of the wrong time and a hydration mismatch.
  // The intake time is 7am SAST for everyone, so state the zone.
  const TZ = 'Africa/Johannesburg';
  const day = releaseDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ });
  const time = releaseDate.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: TZ });

  return (
    <div
      className="res-card"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {thumbnail ? (
        <div className="res-card__thumb" style={thumbAspect ? { aspectRatio: thumbAspect, height: 'auto' } : undefined}>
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
            <div className="res-card__actions">
              <a href={pdfPath} className="res-card__link" download>
                {downloadLabel}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="res-card__scheduled">
              <svg className="res-card__clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <p className="res-card__scheduled-label">FIND NOTES ON SUNDAY</p>
              <p className="res-card__scheduled-date">{day} — {time}</p>
            </div>
            <div className="res-card__actions">
              <button className="res-card__link res-card__link--locked" disabled>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                Available {day}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const HERO_BG = 'https://res.cloudinary.com/drto6ifro/image/upload/v1784443594/742215293_27751653101190744_4317350788617782987_n_pmpvvx.jpg';

/* ─── Evangelize card with resolution-probed thumbnail ───
   YouTube serves HTTP 200 + a 120px grey placeholder when a tier is
   missing, so onError alone cannot catch it. Probe best-first and step
   down when the pixels prove the tier is absent. */
const THUMB_TIERS = ['maxres', 'sd', 'hq', 'mq'];

function useBestThumbnail(youtubeId) {
  const [tierIndex, setTierIndex] = useState(0);

  useEffect(() => {
    setTierIndex(0);
    if (!youtubeId) return;
    let cancelled = false;

    const probe = (i) => {
      if (cancelled) return;
      if (i >= THUMB_TIERS.length - 1) {
        setTierIndex(THUMB_TIERS.length - 1);
        return;
      }
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        if (img.naturalWidth <= 120) probe(i + 1);
        else setTierIndex(i);
      };
      img.onerror = () => probe(i + 1);
      img.src = youtubeThumbnail(youtubeId, THUMB_TIERS[i]);
    };

    probe(0);
    return () => { cancelled = true; };
  }, [youtubeId]);

  return youtubeThumbnail(youtubeId, THUMB_TIERS[tierIndex]);
}

function EvangelizeCard({ video, onPlay }) {
  const thumbSrc = useBestThumbnail(video.youtubeId);

  return (
    <motion.button
      type="button"
      className="res-vcard"
      variants={cardReveal}
      onClick={() => video.youtubeId && onPlay(video)}
      aria-label={`Play ${video.title}`}
      disabled={!video.youtubeId}
    >
      <div className="res-vcard__media">
        {video.youtubeId ? (
          <img
            src={thumbSrc}
            alt={video.title}
            loading="lazy"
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
  );
}

export default function Resources() {
  const [mounted, setMounted] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [activeEvangelizeVideo, setActiveEvangelizeVideo] = useState(null);

  // Ref to the "How to Evangelize" section so we can scroll to it from elsewhere.
  const evangelizeRef = useRef(null);

  // Resource cards — filter tags (derived from existing content).
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    document.body.style.overflow = (showImageModal || showVideoModal || activeEvangelizeVideo) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showImageModal, showVideoModal, activeEvangelizeVideo]);

  // Esc closes whichever modal is open
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (activeEvangelizeVideo) setActiveEvangelizeVideo(null);
      else if (showVideoModal) setShowVideoModal(false);
      else if (showImageModal) setShowImageModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEvangelizeVideo, showImageModal, showVideoModal]);

  const handleSaveImage = useCallback(() => {
    const a = document.createElement('a');
    a.href = '/you-are-invited.jpg';
    a.download = 'You are invited.jpg';
    a.click();
  }, []);

  const handleSaveVideo = useCallback(() => {
    const a = document.createElement('a');
    a.href = '/New%20Invite%20Video.mp4';
    a.download = 'New Invite Video.mp4';
    a.click();
  }, []);

  // Smooth-scroll the user from the Soul Winning card down to the video section.
  const scrollToEvangelize = useCallback(() => {
    evangelizeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // 3D tilt + mouse spotlight for cards
  const handleCardMouseMove = useCallback((e) => {
    if (!canTilt()) return;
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
    if (!canTilt()) return;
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
        {/* Optimised poster behind the video — this is what reduced-motion
            users see, since the video is hidden under that preference. */}
        <NextImage
          src={HERO_BG}
          alt=""
          fill
          priority
          sizes="100vw"
          className="res-hero__img"
          aria-hidden="true"
        />
        <video
          className="res-hero__video"
          src="/res-hero.mp4"
          poster="/res-hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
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

          <div className="res-cards__grid">

            {/* Discussion Guide — Covenant Keys to Come Out of Debt (Galatians 3:13)
                Series: Faith, Money, Legacy · Guide 10
                unlocks Sunday 25 Oct 2026, 7:00 AM SAST */}
            {(activeFilter === 'All' || activeFilter === 'Sermon Notes') && (
            <ScheduledCard
              releaseDate={new Date('2026-10-25T07:00:00+02:00')}
              pdfPath="/Covenant%20Keys%20to%20Come%20Out%20of%20Debt%20-%20Discussion%20Guide.pdf"
              title="Covenant Keys to Come Out of Debt"
              description="Discussion guide, Galatians 3:13. Debt is not a number — it is a covenant issue. Ten covenant keys drawn from 2 Peter 1:5–11."
              downloadLabel="Download discussion guide"
              thumbnail="/covenant-keys-thumb.jpg"
              thumbPosition="center"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            />
            )}

            {/* Soul Winning Script */}
            {(activeFilter === 'All' || activeFilter === 'Evangelism') && (
            <div
              className="res-card"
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
                <div className="res-card__actions">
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
              </div>
            </div>
            )}

            {/* Digital Invites */}
            {(activeFilter === 'All' || activeFilter === 'Invites') && (
            <div
              className="res-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="res-card__thumb res-card__thumb--invite">
                <img
                  src="/you-are-invited.jpg"
                  alt=""
                  className="res-card__thumb-img"
                  style={{ objectFit: 'contain', objectPosition: 'center' }}
                  loading="lazy"
                  width={640}
                  height={360}
                />
                <div className="res-card__thumb-shade res-card__thumb-shade--soft" aria-hidden="true" />
                <div className="res-card__thumb-badge">
                  <svg className="res-card__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                </div>
              </div>
              <div className="res-card__body">
                <h3 className="res-card__title">Digital Invites</h3>
                <p className="res-card__desc">Share a welcome video or beautiful invite card with friends and family.</p>
                <div className="res-card__actions">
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
              </div>
            </div>
            )}

          </div>
        </div>
      </section>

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
              <EvangelizeCard key={video.id} video={video} onPlay={setActiveEvangelizeVideo} />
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
                <img src="/you-are-invited.jpg" alt="Invite Card" />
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
