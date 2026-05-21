'use client';
// Programmer by Thapza
// Temporary campaign landing — remove route when the event ends.
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './PromoConference.css';

const HERO_MOBILE_PUBLIC_ID = 'v1778672717/drilldown_bfrbc5.jpg';
const HERO_DESKTOP_PUBLIC_ID = 'v1777968611/Gemini_Generated_Image_q0a5czq0a5czq0a5_gdppue.png';

/** Sharp hero URLs — explicit widths + q_auto:best (avoids soft srcset from generic loader). */
function promoHeroImageUrl(publicId, width) {
  return `https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:best,c_limit,w_${width},dpr_auto/${publicId}`;
}

function promoHeroSrcSet(publicId) {
  return [828, 1280, 1920, 2560]
    .map((w) => `${promoHeroImageUrl(publicId, w)} ${w}w`)
    .join(', ');
}

const HERO_MOBILE_SRC = promoHeroImageUrl(HERO_MOBILE_PUBLIC_ID, 2560);
const HERO_MOBILE_SRC_SET = promoHeroSrcSet(HERO_MOBILE_PUBLIC_ID);
const HERO_DESKTOP_SRC = promoHeroImageUrl(HERO_DESKTOP_PUBLIC_ID, 2560);
const HERO_DESKTOP_SRC_SET = promoHeroSrcSet(HERO_DESKTOP_PUBLIC_ID);

const SPEAKER_FELIX_PORTRAIT =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1778672997/Eloise_Memorial-1.jpg_1_cl71ez.webp';

const SPEAKER_APOSTLE_NICKY_PORTRAIT =
  'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto:good,c_fill,g_face,ar_4:5,w_800,h_1000/v1744102423/488482893_18495245254060936_2196709384250862169_n_ph79ui.jpg';

const SPEAKER_CHRIS_MATHEBULA_PORTRAIT =
  'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_fill,g_face,ar_4:5,w_800,h_1000/v1779099226/1E6A5319_hwgsmw.jpg';

/** Youth night guest portrait — sharp 3:4 delivery (matches card aspect ratio). */
const YOUTH_GUEST_SPEAKER_PORTRAIT =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:best,c_fill,g_auto,ar_3:4,w_1200,h_1600,dpr_auto/v1778590635/SUN_PICS_160325-82.jpg_b9qpmn.webp';

const YOUTH_CONFERENCE_REGISTER_URL =
  'https://www.quicket.co.za/events/376600-beyond-youth-conference#/';

/** Full YouTube URL or 11-character video ID. Or set `NEXT_PUBLIC_PROMO_YOUTUBE_VIDEO_ID` in `.env.local` (overrides this). Leave empty to hide this block until the link is ready. */
const PROMO_VIDEO_YOUTUBE_INPUT = 'https://youtu.be/bWnckP3aiuM';

function getYouTubeVideoId(urlOrId) {
  if (!urlOrId || typeof urlOrId !== 'string') return null;
  const s = urlOrId.trim();
  if (!s) return null;
  const match = s.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  if (match) return match[1];
  return /^[\w-]{11}$/.test(s) ? s : null;
}

const PROMO_FEATURE_VIDEO_ID = getYouTubeVideoId(
  (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_PROMO_YOUTUBE_VIDEO_ID) || PROMO_VIDEO_YOUTUBE_INPUT
);

/** Set true to show the Kids conference block on /promo */
const SHOW_KIDS_CONFERENCE_SECTION = false;

export default function PromoConference() {
  const [isPageReady, setIsPageReady] = useState(false);
  const kidsSectionRef = useRef(null);
  const kidsParallaxRef = useRef(null);
  const kidsPanelRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPageReady(true);
      return;
    }
    const raf = requestAnimationFrame(() => setIsPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!SHOW_KIDS_CONFERENCE_SECTION) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = { bg: 0, panel: 0 };
    const currents = { bg: 0, panel: 0 };
    let rafId = null;

    const computeTargets = () => {
      const section = kidsSectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -60 || rect.top > vh + 60) {
        targets.bg = 0;
        targets.panel = 0;
        return;
      }
      const focalY = rect.top + rect.height * 0.42;
      const normalized = (focalY - vh * 0.5) / (vh * 0.72);
      const clamped = Math.max(-1, Math.min(1, normalized));
      targets.bg = clamped * -68;
      targets.panel = clamped * 16;
    };

    const tick = () => {
      const bg = kidsParallaxRef.current;
      const panel = kidsPanelRef.current;
      if (!bg) {
        rafId = null;
        return;
      }
      const ease = 0.14;
      currents.bg += (targets.bg - currents.bg) * ease;
      currents.panel += (targets.panel - currents.panel) * ease;
      const bgY = currents.bg.toFixed(2);
      const pY = currents.panel.toFixed(2);
      bg.style.transform = `translate3d(0, ${bgY}px, 0) scale(1.09)`;
      if (panel) {
        panel.style.transform = `translate3d(0, ${pY}px, 0)`;
      }
      const settled =
        Math.abs(targets.bg - currents.bg) < 0.45 && Math.abs(targets.panel - currents.panel) < 0.45;
      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const kick = () => {
      computeTargets();
      if (rafId == null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    kick();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    return () => {
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`promo-conference${isPageReady ? ' promo-conference--loaded' : ''}`}>
      <h1 className="promo-conference__sr-only">Beyond Conference</h1>
      <section className="promo-conference__hero" aria-label="Conference promotion">
        <div className="promo-conference__hero-artwork">
          <div className="promo-conference__hero-media" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <picture>
              <source
                media="(min-width: 768px)"
                srcSet={HERO_DESKTOP_SRC_SET}
                sizes="100vw"
              />
              <img
                src={HERO_MOBILE_SRC}
                srcSet={HERO_MOBILE_SRC_SET}
                sizes="100vw"
                alt=""
                className="promo-conference__hero-img"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="promo-conference__hero-overlay" />
          </div>
        </div>
        <div className="promo-conference__hero-content container">
          <div className="promo-conference__lead-card">
            <div className="promo-conference__lead-glass">
              <p className="promo-conference__lead-text">
                Join us for three evenings at NBCFC. Everyone is welcome. Bring a friend, and come expecting <strong>God to move</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {PROMO_FEATURE_VIDEO_ID ? (
        <section
          className="promo-conference__section promo-conference__section--video"
          aria-labelledby="promo-video-heading"
        >
          <div className="container">
            <header className="promo-conference__video-header">
              <p className="promo-conference__video-eyebrow">
                Watch
              </p>
              <h2 id="promo-video-heading" className="promo-conference__h2 promo-conference__h2--video">
                Beyond in motion
              </h2>
              <p className="promo-conference__video-lede">
                A short look at the nights we are building toward — same heart, same house, same welcome.
              </p>
            </header>

            <div className="promo-conference__video-stage">
              <div className="promo-conference__video-glow" aria-hidden="true" />
              <div className="promo-conference__video-frame">
                <iframe
                  className="promo-conference__video-iframe"
                  src={`https://www.youtube-nocookie.com/embed/${PROMO_FEATURE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${PROMO_FEATURE_VIDEO_ID}&playsinline=1&rel=0&modestbranding=1`}
                  title="Beyond Conference highlight video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            <div className="promo-conference__video-foot">
              <a
                className="promo-conference__video-youtube-link"
                href={`https://www.youtube.com/watch?v=${PROMO_FEATURE_VIDEO_ID}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open on YouTube</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
              <span className="promo-conference__video-foot-note">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="15.54" y1="8.46" x2="15.54" y2="15.54"/><line x1="19.07" y1="4.93" x2="19.07" y2="19.07"/></svg>
                Starts muted and loops — unmute in the player if you want sound.
              </span>
            </div>
          </div>
        </section>
      ) : null}

      <section className="promo-conference__section promo-conference__section--dates" aria-labelledby="promo-dates-heading">
        <div className="container">
          <div className="promo-conference__dates-header">
            <h2 id="promo-dates-heading" className="promo-conference__h2 promo-conference__h2--dates">
              When &amp; how
            </h2>
          </div>
          <ul className="promo-conference__chip-row" role="list">
            <li className="promo-conference__chip promo-conference__chip--emphasis">
              <div className="promo-conference__chip-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <div className="promo-conference__chip-content">
                <span className="promo-conference__chip-label">Dates</span>
                <span className="promo-conference__chip-value">30 June – 2 July</span>
              </div>
            </li>
            <li className="promo-conference__chip">
              <div className="promo-conference__chip-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>
              </div>
              <div className="promo-conference__chip-content">
                <span className="promo-conference__chip-label">Schedule</span>
                <span className="promo-conference__chip-value">Every night</span>
              </div>
            </li>
            <li className="promo-conference__chip">
              <div className="promo-conference__chip-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div className="promo-conference__chip-content">
                <span className="promo-conference__chip-label">Time</span>
                <span className="promo-conference__chip-value">7:00 PM</span>
              </div>
            </li>
            <li className="promo-conference__chip promo-conference__chip--free">
              <div className="promo-conference__chip-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><line x1="13" x2="13" y1="5" y2="19"/></svg>
              </div>
              <div className="promo-conference__chip-content">
                <span className="promo-conference__chip-label">Admission</span>
                <span className="promo-conference__chip-value">Free event</span>
              </div>
            </li>
          </ul>
          <div className="promo-conference__venue-card">
            <div className="promo-conference__venue-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div className="promo-conference__venue-details">
              <p className="promo-conference__venue-title">Main venue</p>
              <p className="promo-conference__venue-address">NBCFC · 5 Huckleberry Road, Freeway Park, Boksburg</p>
            </div>
          </div>
        </div>
      </section>

      <section className="promo-conference__section promo-conference__section--lineup" aria-labelledby="promo-lineup-heading">
        <div className="container">
          <header className="promo-conference__lineup-header">
            <p className="promo-conference__lineup-eyebrow">Featured guests</p>
            <h2 id="promo-lineup-heading" className="promo-conference__h2 promo-conference__h2--lineup">
              Line-up
            </h2>
            <p className="promo-conference__lineup-lede">
              Teachers and ministers joining us across the conference week.
            </p>
          </header>

          <ul className="promo-conference__lineup-grid" role="list">
            <li className="promo-conference__lineup-item">
              <article className="promo-conference__lineup-card">
                <div className="promo-conference__lineup-photo">
                  <Image
                    src={SPEAKER_FELIX_PORTRAIT}
                    alt="Felix Okoh, guest speaker at Beyond Conference"
                    fill
                    className="promo-conference__lineup-img"
                    sizes="(max-width: 767px) 92vw, 33vw"
                    quality={88}
                  />
                  <div className="promo-conference__lineup-overlay" />
                </div>
                <div className="promo-conference__lineup-body">
                  <p className="promo-conference__lineup-role">Guest speaker</p>
                  <p className="promo-conference__lineup-name">Felix Okoh</p>
                </div>
              </article>
            </li>

            <li className="promo-conference__lineup-item">
              <article className="promo-conference__lineup-card">
                <div className="promo-conference__lineup-photo">
                  <Image
                    src={SPEAKER_APOSTLE_NICKY_PORTRAIT}
                    alt="Apostle Nicky van der Westhuizen, guest speaker at Beyond Conference"
                    fill
                    unoptimized
                    className="promo-conference__lineup-img"
                    sizes="(max-width: 767px) 92vw, 33vw"
                  />
                  <div className="promo-conference__lineup-overlay" />
                </div>
                <div className="promo-conference__lineup-body">
                  <p className="promo-conference__lineup-role">Guest speaker</p>
                  <p className="promo-conference__lineup-name">Apostle Nicky van der Westhuizen</p>
                </div>
              </article>
            </li>

            <li className="promo-conference__lineup-item">
              <article className="promo-conference__lineup-card">
                <div className="promo-conference__lineup-photo">
                  <Image
                    src={SPEAKER_CHRIS_MATHEBULA_PORTRAIT}
                    alt="Chris Mathebula, guest speaker at Beyond Conference"
                    fill
                    unoptimized
                    className="promo-conference__lineup-img"
                    sizes="(max-width: 767px) 92vw, 33vw"
                  />
                  <div className="promo-conference__lineup-overlay" />
                </div>
                <div className="promo-conference__lineup-body">
                  <p className="promo-conference__lineup-role">Guest speaker</p>
                  <p className="promo-conference__lineup-name">Chris Mathebula</p>
                </div>
              </article>
            </li>
          </ul>
        </div>
      </section>

      {SHOW_KIDS_CONFERENCE_SECTION ? (
      <section
        ref={kidsSectionRef}
        className="promo-conference__section promo-conference__section--kids"
        aria-labelledby="promo-kids-heading"
      >
        <div ref={kidsParallaxRef} className="promo-conference__kids-parallax-bg" aria-hidden="true" />
        <div className="container promo-conference__kids-container">
          <div ref={kidsPanelRef} className="promo-conference__kids-panel promo-conference__kids-panel--parallax">
            <div className="promo-conference__kids-copy">
              <h2 id="promo-kids-heading" className="promo-conference__h2 promo-conference__h2--on-dark">
                Kids conference
              </h2>
              <p className="promo-conference__kids-lead">
                We&apos;re putting together a fun programme for your kids during the conference — same evenings as the main
                sessions.
              </p>
              <ul className="promo-conference__kids-list" role="list">
                <li>
                  <strong>30 June – 2 July</strong> — same three nights as the main gathering
                </li>
                <li>
                  <strong>R100</strong> covers all three nights
                </li>
                <li>
                  <strong>Ages 3+</strong> welcome
                </li>
              </ul>
              <Link href="/kids" className="promo-conference__btn promo-conference__btn--outline">
                Visit NBCFC Kids
              </Link>
            </div>
            <div className="promo-conference__kids-price" aria-hidden="true">
              <div className="promo-conference__kids-price-amount">
                <span className="promo-conference__kids-price-currency">R</span>
                <span className="promo-conference__kids-price-num">100</span>
              </div>
              <span className="promo-conference__kids-price-note">3 nights</span>
            </div>
          </div>
        </div>
      </section>
      ) : null}

      <section className="promo-conference__section promo-conference__section--youth-cta" aria-labelledby="promo-youth-heading">
        <div className="container">
          <div className="promo-conference__youth-shell">
            <div className="promo-conference__youth-ribbon" aria-hidden="true" />
            <div className="promo-conference__youth-layout">
              <div className="promo-conference__youth-inner">
                <p className="promo-conference__youth-kicker">
                  <span className="promo-conference__youth-kicker-dot" aria-hidden="true" /> Do not skip this night
                </p>
                <h2 id="promo-youth-heading" className="promo-conference__youth-title">
                  Friday 3 July<br />
                  <span className="promo-conference__youth-title-accent">Youth conference</span>
                </h2>
                <div className="promo-conference__youth-guest">
                  <div className="promo-conference__youth-guest-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
                  </div>
                  <div className="promo-conference__youth-guest-info">
                    <span className="promo-conference__youth-guest-label">Guest speaker</span>
                    <span className="promo-conference__youth-guest-name">Pastor Kabelo Mabalane</span>
                  </div>
                </div>
                <p className="promo-conference__youth-copy">
                  The three free evening gatherings build momentum — Friday 3 July is for our young people,{' '}
                  <strong>ages 12–18</strong>: <strong>R100</strong> per person, with a <strong>2:00 PM</strong> or{' '}
                  <strong>7:00 PM</strong> session — worship, word, and community. If you are in this age range (or you
                  parent someone who is), lock this date in now.
                </p>
                <div className="promo-conference__youth-actions">
                  <a
                    href={YOUTH_CONFERENCE_REGISTER_URL}
                    className="promo-conference__btn promo-conference__btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register now
                  </a>
                  <Link href="/youth" className="promo-conference__btn promo-conference__btn--ghost">
                    Youth at NBCFC
                  </Link>
                </div>
              </div>
              <aside className="promo-conference__youth-portrait" aria-label="Youth conference guest speaker">
                <div className="promo-conference__youth-photo">
                  <Image
                    src={YOUTH_GUEST_SPEAKER_PORTRAIT}
                    alt="Pastor Kabelo Mabalane, guest speaker at the Youth conference"
                    fill
                    className="promo-conference__youth-img"
                    sizes="(max-width: 899px) min(92vw, 480px), 680px"
                    quality={95}
                    unoptimized
                  />
                  <div className="promo-conference__youth-overlay" />
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
