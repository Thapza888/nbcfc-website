
"use client";

// --- Interest Sign-Up Form ---
function InterestSignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/sbi-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, website }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setError(data.error || "Something went wrong. Please try again later.");
      }
    } catch (err) {
      setError("Could not submit. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return <div className="sbi__interest-success">Thank you! We'll remind you when applications open.</div>;
  }

  return (
    <form className="sbi__interest-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <input
        type="text"
        name="website"
        value={website}
        onChange={e => setWebsite(e.target.value)}
        autoComplete="off"
        tabIndex={-1}
        aria-hidden="true"
        style={{ display: 'none' }}
      />
      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          className="sbi__interest-input"
        />
      </label>
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="sbi__interest-input"
        />
      </label>
      <button type="submit" className="sbi__btn sbi__btn--secondary" disabled={loading}>
        {loading ? "Submitting..." : "Remind Me / Register Interest"}
      </button>
      {error && <div style={{ color: 'red', fontSize: 14 }}>{error}</div>}
    </form>
  );
}

import React, { useState, useEffect, useRef, memo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeInLeft, fadeInRight } from '../../components/Animations/Animations';
import './SBI.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const SCHOLARSHIP_FORM = 'https://form.jotform.com/251961583403054';

/* Intro video shown straight after the About section. */
const SBI_VIDEO_ID = 'okGNR2DlmHU';

const firstYearSubjects = {
  'Biblical Foundation': ['12 Pillars of Faith', 'Bible Doctrines', 'New Testament Survey', 'Old Testament Survey', 'Church History'],
  'Spiritual Development': ['The Anointing', 'Authority of the Believer', 'Christ the Healer', 'The Holy Spirit and Gifts of the Spirit', 'Prayer', 'Introduction to Revival Studies'],
  'Christian Living': ['Christian Lifestyle', 'Soul Winning I', 'Financial Stewardship', 'People Skills', 'Love Walk', 'Freedom'],
  'Leadership & Ministry': ['Leadership', 'Sonship', 'Grace', 'Ministries (Small groups, Student ministry, Children\'s ministry)', 'Technical & Visual', 'Missions'],
  'Practical Training': ['Helps & The Local Church (Dream team training)', 'English – Spelling, Grammar, Email'],
};

const secondYearSubjects = {
  'Advanced Biblical Studies': ['Blood Covenant', 'The Book of Acts', 'Devil & Demons', 'Faith', 'Old Testament Men of Faith', 'The Tabernacle of Moses'],
  'Ministry & Leadership': ['Homiletics', 'Ministry Gifts', 'Preparation for Ministry', 'Leadership 2 (John Maxwell)', 'Church structures & systems, board of directors, governance', 'Foundations of pastoral care (funerals, Weddings, Baptism)'],
  'Spiritual Development': ['Prayer', 'Signs & Wonders', 'Hosting supernatural Impacting the nations', 'Soul Winning II', 'Worship as a Lifestyle'],
  'Practical Ministry': ['The Minister\'s Family', 'Church Finance', 'Missions 2', 'Visual arts', 'Technical arts', 'Human relationship'],
  'Leadership Development': ['Grow leaders Podcasts'],
};

const faqs = [
  {
    q: 'Can I use my certificate to apply for further studies at a university?',
    a: 'SBI is not accredited by South African universities. Our academic programs are accredited by Theological Accreditation International (TACI), a U.S.-based accrediting body. Therefore, SBI qualifications are not formally recognized for admission into South African tertiary institutions.',
  },
  {
    q: 'What opportunities are available after completing my studies at SBI?',
    a: 'Graduates of SBI are well-equipped for full-time or part-time ministry, continued theological education through TACI-accredited institutions, and meaningful engagement within the marketplace. The program empowers individuals to lead and serve wherever they are called.',
  },
  {
    q: 'Can I become a member of NBCFC when I am a student at SBI?',
    a: 'Yes. Students are welcome to apply for membership at NBCFC, provided they are not currently committed to another local church. If affiliated with another congregation, a formal release letter from your senior pastor will be required.',
  },
];

/* ---------------------------------------------------------------------------
   DRAFT CONTENT — NOT REAL PEOPLE. REPLACE BEFORE PUBLISH.

   These three quotes are placeholders written to establish the shape, length
   and voice of the graduate-proof section. They are not statements from real
   graduates of SBI, and the names are invented. Publishing invented
   testimonials attributed to named people is a misrepresentation, even on a
   church site — and a real reputational risk if a graduate or their family
   reads it.

   SHOW_GRADUATES is therefore false and the section does not render. To turn
   it on: replace `quote`, `name` and `role` below with three real graduates
   (with their written permission), then set SHOW_GRADUATES to true. The
   section is built and styled, so nothing else needs touching. It also holds
   with two cards if you can only get two.
   --------------------------------------------------------------------------- */
const SHOW_GRADUATES = false;

const GRADUATES = [
  {
    quote:
      'SBI gave me a framework for ministry, not just the desire for it. By my second year I was leading a team I would not have been trusted with before.',
    name: 'Placeholder Name',
    role: 'Graduate, Class of 2024',
    photo: null,
  },
  {
    quote:
      'The practical component is the difference. You are in a room with people who need ministry from the first term, not after graduation.',
    name: 'Placeholder Name',
    role: 'Graduate, Class of 2023',
    photo: null,
  },
  {
    quote:
      'I came for knowledge and left with a conviction that has not faded. The doctrine was taught carefully, and so was how to carry it.',
    name: 'Placeholder Name',
    role: 'Graduate, Class of 2024',
    photo: null,
  },
];

const galleryImages = [
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880680/624169659_1283278547158208_2874631657658794235_n_xbcqdr.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880665/625947307_1283278387158224_1991757199194853797_n_aj36ul.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880658/624324973_1283278347158228_1249072648550186108_n_emousn.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880651/623365738_1283278293824900_3035687175050706264_n_wvzbbm.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880645/626019963_1283277680491628_9014482703064244568_n_h43016.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880639/626411427_1283277650491631_6799509444296229867_n_cmtdfp.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880629/626054731_1283277610491635_6311457479144508988_n_zn8k3z.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880619/624643385_1283277410491655_5697466294623665683_n_yinnxb.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880580/624548435_1283277453824984_2106995651103458845_n_rursio.jpg', alt: 'SBI gallery' },
  { src: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772880624/625055286_1283277413824988_3182250127626290504_n_pxjg6w.jpg', alt: 'SBI gallery' },
];

/* Hero reel — same standard as the homepage hero: 0.85x cinematic slowdown,
   fade-in on load, only fetched when the hero is in view and the visitor
   hasn't asked for reduced motion or data saving. The photo <picture> in the
   hero background stays as the fallback if the video errors. */
const SbiHeroVideo = memo(function SbiHeroVideo({ onError, shouldLoadVideo }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.playbackRate = 0.7;

    const handleLoadedMetadata = () => {
      videoEl.playbackRate = 0.7;
    };

    videoEl.addEventListener('loadedmetadata', handleLoadedMetadata);
    return () => videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
  }, [shouldLoadVideo]);

  return (
    <AnimatePresence>
      {shouldLoadVideo && (
        <motion.div
          className="sbi__hero-video-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'block' }}
        >
          <video
            ref={videoRef}
            className="sbi__hero-video"
            src="/sbi-hero.mp4?v=1"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/sbi-hero-fallback.jpg"
            aria-hidden="true"
            onError={onError}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
});

function SBI() {
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [heroInView, setHeroInView] = useState(false);
  const [allowHeroVideo, setAllowHeroVideo] = useState(true);
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
  const heroRef = useRef(null);
  const [lifeActiveIndex, setLifeActiveIndex] = useState(0);
  const lifeTrackRef = useRef(null);
  const [programsYear, setProgramsYear] = useState('year1');
  const [videoPlaying, setVideoPlaying] = useState(false);

  const handleLifeScroll = () => {
    const track = lifeTrackRef.current;
    if (!track || !track.children.length) return;
    const card = track.children[0];
    const step = card.offsetWidth + 12;
    setLifeActiveIndex(Math.min(
      galleryImages.length - 1,
      Math.max(0, Math.round(track.scrollLeft / step))
    ));
  };

  const scrollLifeTo = (i) => {
    const track = lifeTrackRef.current;
    if (!track || !track.children.length) return;
    const card = track.children[0];
    track.scrollTo({ left: i * (card.offsetWidth + 12), behavior: 'smooth' });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = navigator.connection && navigator.connection.saveData;
    setAllowHeroVideo(!mediaQuery.matches && !saveData);
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      setHeroInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setHeroInView(true);
      },
      { root: null, threshold: 0.15 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e) => { if (e.key === 'Escape') setLightboxSrc(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxSrc]);

  return (
    <div className="sbi">
      {/* Hero */}
      <section className="sbi__hero" ref={heroRef}>
        <div className="sbi__hero-background">
          {/* Fallback = exact first frame of the reel (self-hosted), so the
              photo-to-video handoff is seamless — no flash of a different
              image. object-fit: cover crops it per breakpoint, same as the
              video itself. */}
          <img
            src="/images/sbi-hero-fallback.jpg"
            alt=""
            className="sbi__hero-image"
            fetchPriority="high"
            decoding="async"
          />
          {/* Hero reel: clip 1 (1E6A9210) plays full, clips 2–3 cut to 7s each.
              Photo <picture> above is the fallback if video errors or is gated off. */}
          {!heroVideoFailed && (
            <SbiHeroVideo
              onError={() => setHeroVideoFailed(true)}
              shouldLoadVideo={heroInView && allowHeroVideo}
            />
          )}
          <div className="sbi__hero-overlay" />
        </div>
        <div className="sbi__hero-content">
          <motion.div
            className="sbi__hero-text"
            initial={heroContentTransition.initial}
            animate={heroContentTransition.animate}
            transition={heroContentTransition.transition}
          >
            <Image
              src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1771312849/download_dtcmya_us5rj3_owxlll.png"
              alt="SBI"
              className="sbi__hero-badge-img"
              width={180}
              height={64}
              priority
            />
            <h1 className="sbi__hero-title">Raising a <span className="sbi__hero-accent">Remnant</span><br />of Revivalists</h1>
            <p className="sbi__hero-subtitle">
              Supernatural Bible Institute (SBI) is dedicated to equipping men and women with the fire of revival, biblical truth, and practical ministry skills to impact nations for the Kingdom of God.
            </p>
          </motion.div>
          <div className="sbi__hero-buttons">
            <motion.a
              href={SCHOLARSHIP_FORM}
              target="_blank"
              rel="noopener noreferrer"
              className="sbi__hero-btn sbi__hero-btn--primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Apply Now
            </motion.a>
          </div>
        </div>
      </section>

      {/* Stats strip — page-verbatim fragments only */}
      <aside className="sbi__stats" aria-label="SBI at a glance">
        <div className="sbi__stats-grid">
          <div className="sbi__stat"><span className="sbi__stat-value">2-Year</span><span className="sbi__stat-label">Program</span></div>
          <div className="sbi__stat"><span className="sbi__stat-value">Boksburg</span><span className="sbi__stat-label">South Africa</span></div>
          <div className="sbi__stat"><span className="sbi__stat-value">TACI</span><span className="sbi__stat-label">Accredited</span></div>
        </div>
      </aside>

      <div className="sbi__main">
        <motion.div className="sbi__container" initial="initial" animate="animate" variants={staggerContainer}>
          {/* About */}
          <motion.section id="about" className="sbi__section sbi__section--about" variants={fadeInUp}>
            <div className="sbi__about-header sbi__section-head">
              <h2 className="sbi__section-title">About SBI</h2>
              <p className="sbi__intro">
                Supernatural Bible Institute is part of New Beginning Christian Family Church, led by Apostle Nicky and Pastor Lillian van der Westhuizen.
              </p>
            </div>

            <div className="sbi__about-content">
              {/* Mission Card */}
              <motion.div className="sbi__about-mission-card" variants={fadeInLeft} whileHover={{ y: -4 }}>
                <div className="sbi__mission-card-accent" aria-hidden="true" />
                <h3>Our Mission</h3>
                <p className="sbi__mission-lead">
                  To train revivalists for ministry, combining the Word of God and the power of the Holy Spirit to launch students into real-life missions and ministry.
                </p>
                <p className="sbi__mission-detail">
                  SBI incorporates course material from The River University Florida (TACI-accredited) to equip students for ministry with the fire of God, soul-winning, and nation-shaking impact.
                </p>
              </motion.div>

              {/* Training value cards */}
              <div className="sbi__value-grid">
                <motion.div className="sbi__value-card" variants={fadeInUp} whileHover={{ y: -4 }}>
                  <span className="sbi__value-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                  </span>
                  <h3>TACI-Accredited</h3>
                  <p>Course material from The River University Florida</p>
                </motion.div>
                <motion.div className="sbi__value-card" variants={fadeInUp} whileHover={{ y: -4 }}>
                  <span className="sbi__value-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  </span>
                  <h3>Certificate of Completion</h3>
                  <p>Graduates receive official certification</p>
                </motion.div>
                <motion.div className="sbi__value-card" variants={fadeInUp} whileHover={{ y: -4 }}>
                  <span className="sbi__value-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18" /></svg>
                  </span>
                  <h3>Real-Life Ministry</h3>
                  <p>Practical missions and ministry experience</p>
                </motion.div>
                <motion.div className="sbi__value-card" variants={fadeInUp} whileHover={{ y: -4 }}>
                  <span className="sbi__value-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>
                  </span>
                  <h3>Revival Fire</h3>
                  <p>Equipped to carry God&apos;s fire to the nations</p>
                </motion.div>
              </div>
            </div>

            {/* Quote Banner */}
            <motion.div className="sbi__quote-banner" variants={fadeInUp}>
              <div className="sbi__quote-content">
                <div className="sbi__quote-mark" aria-hidden="true">&ldquo;</div>
                <blockquote>
                  Our heart is to raise a remnant of revivalists who carry the fire of God to the nations.
                </blockquote>
                <cite>— SBI Leadership</cite>
              </div>
            </motion.div>
          </motion.section>

          {/* Video */}
<motion.section id="video" className="sbi__section sbi__section--video" variants={fadeInUp}>
  {/* Click-to-play: only the poster loads up front. The YouTube
                player is not requested until a visitor presses play, so this
                section never slows the page down. */}
            <div className="sbi__video-frame">
              {videoPlaying ? (
                <iframe
                  className="sbi__video-iframe"
                  src={`https://www.youtube.com/embed/${SBI_VIDEO_ID}?rel=0&autoplay=1`}
                  title="Supernatural Bible Institute"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="sbi__video-facade"
                  onClick={() => setVideoPlaying(true)}
                  aria-label="Play the Supernatural Bible Institute video"
                >
                  <Image
                    className="sbi__video-poster"
                    src={`https://i.ytimg.com/vi/${SBI_VIDEO_ID}/maxresdefault.jpg`}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 1000px"
                    unoptimized
                  />
                  <span className="sbi__video-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
          </motion.section>

          {/* Gallery */}
          <motion.section id="gallery" className="sbi__section sbi__section--gallery" variants={fadeInUp}>
            <div className="sbi__gallery-header">
              <h2 className="sbi__section-title">Life at SBI</h2>
              <p className="sbi__intro">Experience the vibrant community, powerful worship, and hands-on ministry training that defines life at Supernatural Bible Institute.</p>
            </div>

            {/* Desktop cinematic lead: one full-width feature photo under the
                intro, then the rest in a calm even grid. No hover states,
                tap opens lightbox. */}
            <button
              type="button"
              className="sbi__life-lead"
              onClick={() => setLightboxSrc(galleryImages[2].src)}
              aria-label={`Enlarge gallery image 3 of ${galleryImages.length}`}
            >
              <Image
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
                className="sbi__life-lead-image"
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                loading="lazy"
              />
            </button>

            {/* Desktop even grid for the rest — no hover states. */}
            <div className="sbi__gallery-grid">
              {galleryImages.map((img, i) => (i === 2 ? null : (
                <button
                  key={img.src}
                  type="button"
                  className="sbi__gallery-thumb"
                  onClick={() => setLightboxSrc(img.src)}
                  aria-label={`Enlarge gallery image ${i + 1} of ${galleryImages.length}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    className="sbi__gallery-thumb-image"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    loading="lazy"
                  />
                </button>
              )))}
            </div>

            {/* Mobile: compact swipe carousel with tap dots — one row high,
                never a long scroll of photos. */}
            <div className="sbi__life-carousel">
              <div
                className="sbi__life-track"
                ref={lifeTrackRef}
                onScroll={handleLifeScroll}
              >
                {galleryImages.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    className="sbi__life-card"
                    onClick={() => setLightboxSrc(img.src)}
                    aria-label={`Enlarge gallery image ${i + 1} of ${galleryImages.length}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      className="sbi__life-card-image"
                      fill
                      sizes="78vw"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
              <div className="sbi__gallery-dots" role="tablist" aria-label="Gallery photos">
                {galleryImages.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={lifeActiveIndex === i}
                    className={`sbi__gallery-dot ${lifeActiveIndex === i ? 'sbi__gallery-dot--active' : ''}`}
                    onClick={() => scrollLifeTo(i)}
                    aria-label={`Show photo ${i + 1} of ${galleryImages.length}`}
                  />
                ))}
              </div>
            </div>
            {lightboxSrc && (
              <div
                className="sbi__lightbox"
                role="dialog"
                aria-modal="true"
                aria-label="Enlarged gallery image"
                onClick={() => setLightboxSrc(null)}
              >
                <button
                  type="button"
                  className="sbi__lightbox-close"
                  onClick={() => setLightboxSrc(null)}
                  aria-label="Close enlarged image"
                >
                  ×
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lightboxSrc} alt="SBI gallery enlarged" className="sbi__lightbox-image" />
              </div>
            )}

            {/* Call to Action */}
            <div className="sbi__gallery-cta">
              <div className="sbi__gallery-cta-right">
                <p className="sbi__gallery-cta-line">
                  Applications open ahead of each intake.
                </p>
                <a href={SCHOLARSHIP_FORM} target="_blank" rel="noopener noreferrer" className="sbi__btn sbi__btn--primary">
                  Start your application
                </a>
              </div>
            </div>




          </motion.section>

          {/* Programs */}
          <motion.section id="programs" className="sbi__section sbi__section--programs" variants={fadeInUp}>
            <div className="sbi__programs-header sbi__section-head">
              <h2 className="sbi__section-title">Programs & Curriculum</h2>
              <p className="sbi__intro">
                A comprehensive 2-year program designed to equip revivalists with biblical knowledge, practical ministry skills, and leadership development.
              </p>
            </div>

            {/* Year toggle: one year visible at a time — no playlist wall. */}
            <div className="sbi__year-toggle" role="group" aria-label="Select study year">
              <button
                type="button"
                className={`sbi__year-toggle-btn ${programsYear === 'year1' ? 'sbi__year-toggle-btn--active' : ''}`}
                aria-pressed={programsYear === 'year1'}
                onClick={() => setProgramsYear('year1')}
              >
                Year 1
              </button>
              <button
                type="button"
                className={`sbi__year-toggle-btn ${programsYear === 'year2' ? 'sbi__year-toggle-btn--active' : ''}`}
                aria-pressed={programsYear === 'year2'}
                onClick={() => setProgramsYear('year2')}
              >
                Year 2
              </button>
            </div>

            <div className="sbi__programs-years">
              {programsYear === 'year1' ? (
              <div className="sbi__year-card" key="year1">
                <div className="sbi__year-card-accent" aria-hidden="true" />
                <div className="sbi__year-card-inner">
                  <div className="sbi__year-card-header">
                    <span className="sbi__year-label">Year 1</span>
                    <h3>Foundation & Formation</h3>
                  </div>
                  <div className="sbi__year-content">
                    {Object.entries(firstYearSubjects).map(([category, subjects], ci) => (
                      <details key={category} className="sbi__curriculum-category" open={ci === 0}>
                        <summary className="sbi__curriculum-category-title">{category}</summary>
                        <ul className="sbi__subject-list">
                          {subjects.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
              ) : (
              <div className="sbi__year-card" key="year2">
                <div className="sbi__year-card-accent" aria-hidden="true" />
                <div className="sbi__year-card-inner">
                  <div className="sbi__year-card-header">
                    <span className="sbi__year-label">Year 2</span>
                    <h3>Advanced Ministry Training</h3>
                  </div>
                  <div className="sbi__year-content">
                    {Object.entries(secondYearSubjects).map(([category, subjects], ci) => (
                      <details key={category} className="sbi__curriculum-category" open={ci === 0}>
                        <summary className="sbi__curriculum-category-title">{category}</summary>
                        <ul className="sbi__subject-list">
                          {subjects.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
              )}
            </div>

            {/* Practical Experience Banner */}
            <div className="sbi__practical-banner">
              <div className="sbi__practical-content">
                <h3>Practical Ministry Experience</h3>
                <p>Beyond classroom learning, students engage in weekly outreach, church involvement, and real-world ministry assignments to develop spiritual gifts and leadership skills in action.</p>
              </div>
              <div className="sbi__practical-stats">
                <div className="sbi__stat-item">
                  <div className="sbi__stat-value">Weekly</div>
                  <div className="sbi__stat-label">Outreach</div>
                </div>
                <div className="sbi__stat-item">
                  <div className="sbi__stat-value">Hands-On</div>
                  <div className="sbi__stat-label">Ministry</div>
                </div>
                <div className="sbi__stat-item">
                  <div className="sbi__stat-value">Real-World</div>
                  <div className="sbi__stat-label">Experience</div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Admissions */}
          <motion.section id="admissions" className="sbi__section sbi__section--admissions" variants={fadeInUp}>
            <div className="sbi__admissions-header">
              <span className="sbi__eyebrow">Admissions</span>
              <h2 className="sbi__section-title">Your Application Journey</h2>
              <p className="sbi__intro">
                SBI is a full-time, in-person program in Boksburg, South Africa. We welcome passionate believers ready to pursue revival and ministry.
              </p>
            </div>

            <ol className="sbi__stepper">
                    <li className="sbi__step">
                      <span className="sbi__step-number">1</span>
                      <div className="sbi__step-content">
                        <h3>Submit Application</h3>
                        <p>Complete the online application form with your details</p>
                      </div>
                    </li>
                    <li className="sbi__step">
                      <span className="sbi__step-number">2</span>
                      <div className="sbi__step-content">
                        <h3>Interview</h3>
                        <p>Meet with our admissions team to discuss your calling</p>
                      </div>
                    </li>
                    <li className="sbi__step">
                      <span className="sbi__step-number">3</span>
                      <div className="sbi__step-content">
                        <h3>Acceptance</h3>
                        <p>Receive your official acceptance letter</p>
                      </div>
                    </li>
                    <li className="sbi__step">
                      <span className="sbi__step-number">4</span>
                      <div className="sbi__step-content">
                        <h3>Enrollment</h3>
                        <p>Complete registration and payment to secure your spot</p>
                      </div>
                    </li>
                  </ol>

            <div className="sbi__requirements-wrapper">
              <motion.div className="sbi__requirements-card" variants={fadeInUp} whileHover={{ y: -4 }}>
                <div className="sbi__admissions-card-accent" aria-hidden="true" />
                <div className="sbi__admissions-card-inner">
                  <h3>Admission Requirements</h3>
                  <div className="sbi__requirements-grid">
                    <div className="sbi__requirement-item">
                      <span className="sbi__requirement-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__requirement-text">
                        <strong>Passion for Ministry</strong>
                        <span>Commitment to the full 2-year program</span>
                      </div>
                    </div>
                    <div className="sbi__requirement-item">
                      <span className="sbi__requirement-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__requirement-text">
                        <strong>Biblical Foundation</strong>
                        <span>Basic biblical knowledge required</span>
                      </div>
                    </div>
                    <div className="sbi__requirement-item">
                      <span className="sbi__requirement-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__requirement-text">
                        <strong>Age Range</strong>
                        <span>18–30 years old</span>
                      </div>
                    </div>
                    <div className="sbi__requirement-item">
                      <span className="sbi__requirement-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__requirement-text">
                        <strong>Interview</strong>
                        <span>Meet with our admissions team</span>
                      </div>
                    </div>
                    <div className="sbi__requirement-item">
                      <span className="sbi__requirement-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__requirement-text">
                        <strong>Reference</strong>
                        <span>Personal reference (if applicable)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* Graduate proof — hidden behind SHOW_GRADUATES until real quotes
              exist. Positioned between Admissions and Tuition so the annual
              cost is read against an outcome rather than in isolation.
              Typographic cards, no portraits: we hold no real graduate
              photographs, and stock faces would misrepresent them. */}
          {SHOW_GRADUATES && (
            <motion.section id="graduates" className="sbi__section sbi__section--graduates" variants={fadeInUp}>
              <div className="sbi__section-head sbi__graduates-header">
                <h2 className="sbi__section-title">From Student to Sent</h2>
                <p className="sbi__intro">
                  Two years of teaching, then a lifetime of carrying it. Graduates leave SBI serving in churches, planting ministries and leading teams across the East Rand and beyond.
                </p>
              </div>

              <div className="sbi__graduates-grid">
                {GRADUATES.map((g, i) => (
                  <figure key={i} className="sbi__graduate-card">
                    <blockquote className="sbi__graduate-quote">{g.quote}</blockquote>
                    <figcaption className="sbi__graduate-meta">
                      <span className="sbi__graduate-name">{g.name}</span>
                      <span className="sbi__graduate-role">{g.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </motion.section>
          )}

          {/* Tuition */}
          <motion.section id="tuition" className="sbi__section sbi__section--tuition" variants={fadeInUp}>
            <div className="sbi__section-head sbi__tuition-header">
              <h2 className="sbi__section-title">Tuition Breakdown</h2>
              <p className="sbi__intro">
                The full annual cost, itemised, with nothing added at registration.
              </p>
            </div>
            <div className="sbi__tuition-layout">
              <div className="sbi__tuition-card">
                <div className="sbi__tuition-breakdown">
                  <div className="sbi__tuition-item">
                    <span className="sbi__tuition-label">Non-refundable Registration</span>
                    <span className="sbi__tuition-amount">R 2,200</span>
                  </div>
                  <div className="sbi__tuition-item">
                    <span className="sbi__tuition-label">Tuition Balance</span>
                    <span className="sbi__tuition-amount">R 12,550</span>
                  </div>
                  <div className="sbi__tuition-item sbi__tuition-item--monthly">
                    <span className="sbi__tuition-label">Monthly Payment Option (11 months)</span>
                    <span className="sbi__tuition-amount">R 1,140/mo</span>
                  </div>
                  <div className="sbi__tuition-divider" aria-hidden="true" />
                  <div className="sbi__tuition-item sbi__tuition-item--total">
                    <span className="sbi__tuition-label">Total Annual Tuition</span>
                    <span className="sbi__tuition-amount">R 14,750</span>
                  </div>
                </div>
                <div className="sbi__admissions-actions">
                  <a href={SCHOLARSHIP_FORM} target="_blank" rel="noopener noreferrer" className="sbi__btn sbi__btn--primary">
                    Apply Now
                  </a>
                  <a href="mailto:sbi@nbcfc.org.za?subject=Admissions%20Question" className="sbi__btn sbi__btn--secondary">
                    Email Admissions
                  </a>
                </div>
              </div>
              <div className="sbi__disclaimer-card">
                <p><strong>Important:</strong> Tuition does not include accommodation, food, transport, or books. Students are responsible for their own living expenses and study materials.</p>
              </div>
            </div>
          </motion.section>

          {/* Scholarship */}
          <motion.section id="scholarship" className="sbi__section sbi__section--scholarship" variants={fadeInUp}>
            <div className="sbi__scholarship-header sbi__section-head">
              <h2 className="sbi__section-title">Scholarship Opportunities</h2>
              <p className="sbi__intro">
                SBI offers scholarships to eligible students. Review the guidelines below and complete the application process.
              </p>
            </div>

            <div className="sbi__scholarship-main">
              <motion.div className="sbi__scholarship-guidelines-card" variants={fadeInLeft} whileHover={{ y: -4 }}>
                <div className="sbi__scholarship-card-accent" aria-hidden="true" />
                <div className="sbi__scholarship-card-inner">
                  <h3>Scholarship Guidelines</h3>
                  <ul className="sbi__guidelines-list">
                    <li className="sbi__guideline-item">
                      <span className="sbi__guideline-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__guideline-content">
                        <strong>Spiritual Growth and Commitment</strong>
                        <span>Genuine love for God and a desire to serve in ministry</span>
                      </div>
                    </li>
                    <li className="sbi__guideline-item">
                      <span className="sbi__guideline-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__guideline-content">
                        <strong>Age Requirement</strong>
                        <span>Applicants must be between 18 and 30 years old</span>
                      </div>
                    </li>
                    <li className="sbi__guideline-item">
                      <span className="sbi__guideline-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__guideline-content">
                        <strong>Academic Performance</strong>
                        <span>Maintain a 70%+ average grade per quarter</span>
                      </div>
                    </li>
                    <li className="sbi__guideline-item">
                      <span className="sbi__guideline-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__guideline-content">
                        <strong>Attendance</strong>
                        <span>100% attendance in classes, practicals, and church requirements</span>
                      </div>
                    </li>
                    <li className="sbi__guideline-item">
                      <span className="sbi__guideline-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__guideline-content">
                        <strong>Awards</strong>
                        <span>Determined by SBI Scholarship Review Committee; may increase up to full tuition</span>
                      </div>
                    </li>
                    <li className="sbi__guideline-item">
                      <span className="sbi__guideline-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__guideline-content">
                        <strong>Conditions</strong>
                        <span>Non-transferable; must be used in award year</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </motion.div>

              <motion.div className="sbi__scholarship-apply-card" variants={fadeInRight} whileHover={{ y: -4 }}>
                <div className="sbi__scholarship-card-accent" aria-hidden="true" />
                <div className="sbi__scholarship-card-inner">
                  <h3>Application Process</h3>
                  <p className="sbi__apply-subtitle">Submission Process</p>
                  <ol className="sbi__apply-steps">
                    <li className="sbi__apply-step">
                      <div className="sbi__apply-step-content">
                        <h4>Complete the Online Form</h4>
                        <p>Fill out the scholarship application with your details</p>
                        <a href={SCHOLARSHIP_FORM} target="_blank" rel="noopener noreferrer" className="sbi__apply-link">
                          Open Application Form →
                        </a>
                      </div>
                    </li>
                  </ol>
                </div>
              </motion.div>

              <motion.div className="sbi__sponsor-banking-card" variants={fadeInRight} whileHover={{ y: -4 }}>
                <div className="sbi__sponsor-card-accent" aria-hidden="true" />
                <div className="sbi__sponsor-card-inner">
                  <h3>Banking Details</h3>
                  <div className="sbi__banking-reference">
                    <span className="sbi__reference-label">Payment Reference</span>
                    <span className="sbi__reference-value">Your Name & Surname • sponsorship</span>
                  </div>
                  <div className="sbi__banking-info">
                    <div className="sbi__banking-item">
                      <span className="sbi__banking-label">Account Name</span>
                      <span className="sbi__banking-value">Bible College</span>
                    </div>
                    <div className="sbi__banking-item">
                      <span className="sbi__banking-label">Bank</span>
                      <span className="sbi__banking-value">First National Bank</span>
                    </div>
                    <div className="sbi__banking-item sbi__banking-item--highlight">
                      <span className="sbi__banking-label">Account Number</span>
                      <span className="sbi__banking-value">62844306755</span>
                    </div>
                    <div className="sbi__banking-item">
                      <span className="sbi__banking-label">Branch Code</span>
                      <span className="sbi__banking-value">250-655</span>
                    </div>
                  </div>
                  <div className="sbi__sponsor-cta">
                    <a href="mailto:sbi@nbcfc.org.za?subject=Sponsorship Inquiry" className="sbi__btn sbi__btn--primary">
                      Contact Us About Sponsorship
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div className="sbi__sponsor-notice" variants={fadeInUp}>
              <p><strong>Please Note:</strong> No section 18A tax certificates are issued for sponsorships. All contributions go directly toward student tuition and training.</p>
            </motion.div>
          </motion.section>

          {/* FAQ */}
          <motion.section id="faq" className="sbi__section sbi__section--faq" variants={fadeInUp}>
            <div className="sbi__section-head sbi__faq-header">
              <h2 className="sbi__section-title">Frequently Asked Questions</h2>
              <p className="sbi__intro">
                What our admissions team is asked most often. If your question is not here, email us and we will answer it directly.
              </p>
            </div>
            <div className="sbi__faq-list">
              {faqs.map((faq) => (
                <details key={faq.q} className="sbi__faq-item">
                  <summary className="sbi__faq-question">{faq.q}</summary>
                  <p className="sbi__faq-answer">{faq.a}</p>
                </details>
              ))}
            </div>
          </motion.section>

          {/* Interest signup — its own band. It previously lived appended to the
              bottom of the gallery section, where nobody scanning for "how do I
              apply" would ever look. */}
          <motion.section id="updates" className="sbi__section sbi__section--updates" variants={fadeInUp}>
            <div className="sbi__updates-band">
              <div className="sbi__updates-copy">
                <h2 className="sbi__interest-title">Not ready to apply yet?</h2>
                <p className="sbi__interest-intro">
                  Leave your details and our admissions team will tell you when the next intake opens. No application, no commitment.
                </p>
              </div>
              <InterestSignupForm />
            </div>
          </motion.section>

          {/* Contact */}
          <motion.section id="contact" className="sbi__section sbi__section--contact" variants={fadeInUp}>
            <div className="sbi__contact-header">
              <h2 className="sbi__section-title">Contact Us</h2>
              <p className="sbi__intro">Reach out to our admissions team. We are here to answer your questions and guide you through your SBI journey.</p>
            </div>

            <div className="sbi__contact-grid">
              <motion.div className="sbi__contact-card" variants={fadeInUp} whileHover={{ y: -6 }}>
                <div className="sbi__contact-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="sbi__contact-content">
                  <h3>Hours</h3>
                  <p>Monday–Thursday<br />8am–4pm</p>
                </div>
              </motion.div>

              <motion.div className="sbi__contact-card" variants={fadeInUp} whileHover={{ y: -6 }}>
                <div className="sbi__contact-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="sbi__contact-content">
                  <h3>Email</h3>
                  <a href="mailto:sbi@nbcfc.org.za">sbi@nbcfc.org.za</a>
                </div>
              </motion.div>

              <motion.div className="sbi__contact-card" variants={fadeInUp} whileHover={{ y: -6 }}>
                <div className="sbi__contact-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="sbi__contact-content">
                  <h3>Location</h3>
                  <a href="https://www.google.com/maps/place/Nbcfc/@-26.26434,28.237633,15z" target="_blank" rel="noopener noreferrer">
                    Huckleberry Road, Boksburg, 1459
                  </a>
                </div>
              </motion.div>
            </div>

            <div className="sbi__contact-cta">
              <p>Ready to take the next step?</p>
              <a href={SCHOLARSHIP_FORM} target="_blank" rel="noopener noreferrer" className="sbi__btn sbi__btn--primary sbi__btn--large">
                Apply Now
              </a>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}

export default SBI;
