'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Droplets,
  Users,
  UserCheck,
  MessageCircle,
  BookOpen,
  Sparkles,
  ExternalLink,
  Sprout,
  Play,
} from 'lucide-react';
import './NewBelievers.css';

const CLD = 'https://res.cloudinary.com/dzqygyvhx/image/upload';
const NB_HERO_ID = process.env.NEXT_PUBLIC_NEW_BELIEVERS_HERO_ID?.trim() || 'v1779877032/Gemini_Generated_Image_knryy5knryy5knry_xhtvs6.png';

/** Mobile: full-frame HD. Tablet/desktop: edge-to-edge HD banner (c_fill + g_auto:faces). */
const NEW_BELIEVERS_HERO = {
  mobile: NB_HERO_ID.startsWith('http') ? NB_HERO_ID : `${CLD}/c_fill,ar_3:4,g_auto:faces,w_2200,dpr_auto,b_rgb:050816,q_auto:best,f_auto/${NB_HERO_ID}`,
  tablet: NB_HERO_ID.startsWith('http') ? NB_HERO_ID : `${CLD}/c_fill,g_auto:faces,w_2200,h_1120,dpr_auto,q_auto:best,f_auto/${NB_HERO_ID}`,
  desktop: NB_HERO_ID.startsWith('http') ? NB_HERO_ID : `${CLD}/c_fill,g_auto:faces,w_3200,h_1140,dpr_auto,q_auto:best,f_auto/${NB_HERO_ID}`,
};

function getYouTubeVideoId(urlOrId) {
  if (!urlOrId || typeof urlOrId !== 'string') return null;
  const s = urlOrId.trim();
  const match = s.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/live\/)([^&\n?#]+)/);
  return match ? match[1] : s.length <= 20 ? s : null;
}

function getPlanningCenterEmbedSrc() {
  const direct = process.env.NEXT_PUBLIC_NEW_BELIEVERS_FORM_EMBED_URL;
  const formId = process.env.NEXT_PUBLIC_NEW_BELIEVERS_FORM_ID;
  if (typeof direct === 'string' && direct.trim()) {
    const u = direct.trim();
    return u.includes('/embed') ? u : `${u.replace(/\/$/, '')}/embed`;
  }
  if (typeof formId === 'string' && formId.trim()) {
    return `https://nbcfc.churchcenter.com/people/forms/${formId.trim()}/embed`;
  }
  return null;
}

const WHATSAPP_SAVE_HREF =
  process.env.NEXT_PUBLIC_NEW_BELIEVERS_WHATSAPP_SAVE_URL ||
  'https://wa.me/27824888582?text=SAVED';

const SERMON_VIDEO_RAW =
  process.env.NEXT_PUBLIC_NEW_BELIEVERS_SERMON_YOUTUBE_ID?.trim() ||
  'https://www.youtube.com/live/1EAW3NFSG0g';
const SERMON_VIDEO_ID = getYouTubeVideoId(SERMON_VIDEO_RAW) || '1EAW3NFSG0g';

const GOOD_NEWS_PDF = process.env.NEXT_PUBLIC_GOOD_NEWS_BOOKLET_PDF_URL?.trim() || '/Good-news-booklet.pdf';

// The old deep link
// (`/groups/unique?enrollment=…&filter=…&tag_id=2005648`) returns 404 on
// Church Center's side — verified live. The church's public group finder at
// `/groups` answers 200, so the "Join Fresh Start" button now points there.
const FRESH_START_GROUP_URL = 'https://nbcfc.churchcenter.com/groups';

const FRESH_START_BG_BASE =
  process.env.NEXT_PUBLIC_NEW_BELIEVERS_FRESH_START_BG_IMAGE?.trim() ||
  'v1780306274/1E6A1115_hevjju.jpg';

/** Full frame from Cloudinary — layout controls crop, not aggressive c_fill zoom */
const FRESH_START_BG_IMAGE = FRESH_START_BG_BASE.startsWith('http')
  ? FRESH_START_BG_BASE
  : `${CLD}/f_auto,q_auto,w_1200,c_limit/${FRESH_START_BG_BASE}`;

const NEXT_STEPS = [
  {
    title: 'Become a member',
    description: 'Walk the Growth Track to discover your purpose and officially connect with NBCFC.',
    href: '/growth-track',
    icon: UserCheck,
  },
  {
    title: 'Join a group',
    description: 'Find community in a connect or small group and grow with others.',
    href: '/groups',
    icon: Users,
  },
  {
    title: 'Get baptized',
    description: 'Take the next step of obedience in water baptism—a public declaration of your faith in Jesus.',
    href: '/baptism',
    icon: Droplets,
  },
];

export default function NewBelievers() {
  const [isPageReady, setIsPageReady] = useState(false);
  // The YouTube player is heavy and slow to start up (Safari especially), so it
  // is not loaded at all until the visitor presses play. Until then we show
  // YouTube's own poster frame — no third-party scripts, no loading delay.
  const [videoPlaying, setVideoPlaying] = useState(false);
  const embedSrc = getPlanningCenterEmbedSrc();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPageReady(true);
      return;
    }

    const raf = requestAnimationFrame(() => setIsPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`newbelievers${isPageReady ? ' newbelievers--loaded' : ''}`}>
      <div className="newbelievers__main">
      <section className="newbelievers__hero page-hero" aria-labelledby="newbelievers-hero-title">
        <div className="newbelievers__hero-bg page-hero__bg" aria-hidden="true">
          <picture>
            <source media="(min-width: 1024px)" srcSet={NEW_BELIEVERS_HERO.desktop} />
            <source media="(min-width: 768px)" srcSet={NEW_BELIEVERS_HERO.tablet} />
            <img
              src={NEW_BELIEVERS_HERO.mobile}
              alt=""
              className="newbelievers__hero-img"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="newbelievers__hero-overlay page-hero__overlay" aria-hidden="true" />
        <div className="newbelievers__hero-content page-hero__content">
          <div className="page-hero__text">
            <h1 id="newbelievers-hero-title" className="newbelievers__hero-title page-hero__title">
              New Believers
            </h1>
            {/* Draft hero line, flagged for approval. Every clause is the
                page's own copy rather than a new claim: "if you prayed the
                salvation prayer" is the form section's wording, and the offer
                to help is the intro card's ("we would love to connect with
                you, pray for you, and help you grow"). */}
            <h2 className="newbelievers__hero-subtitle page-hero__subtitle">
              You prayed the salvation prayer. Let us help you take the next steps in your walk with Jesus.
            </h2>
          </div>
        </div>
      </section>

      <section className="newbelievers__section" aria-labelledby="newbelievers-intro-title">
        <div className="newbelievers__container">
          <div className="newbelievers__intro-card">
            <h2 id="newbelievers-intro-title" className="newbelievers__section-title">
              Welcome home
            </h2>
            <p className="newbelievers__section-text">
              Choosing to follow Jesus is the most important decision you will ever make. The prayer you prayed has
              connected you to God through Jesus Christ. We would love to connect with you, pray for you, and help you
              grow—starting with the form below.
            </p>
          </div>
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--form" aria-labelledby="newbelievers-form-title">
        <div className="newbelievers__container newbelievers__container--narrow">
          <span className="newbelievers__section-eyebrow">Connect</span>
          <h2 id="newbelievers-form-title" className="newbelievers__section-title">
            New believers form
          </h2>
          <p className="newbelievers__section-text newbelievers__section-text--center">
            If you prayed the salvation prayer or you are recommitting your life to Christ, let us know using our secure
            Planning Center form.
          </p>

          {embedSrc ? (
            <div className="newbelievers__embed-wrap">
              <iframe
                title="New believers — Planning Center form"
                src={embedSrc}
                className="newbelievers__embed"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="newbelievers__embed-fallback">
              <a
                href="https://nbcfc.churchcenter.com/people/forms/883713"
                className="newbelievers__cta newbelievers__cta--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                New Believer
              </a>
            </div>
          )}
        </div>
      </section>

      <section
        className="newbelievers__section newbelievers__section--fresh-start"
        aria-labelledby="newbelievers-fresh-start-title"
      >
        <div className="newbelievers__container">
          <div className="newbelievers__fresh-start-grid">
            <article className="newbelievers__fresh-start-card newbelievers__fresh-start-card--join">
              <div className="newbelievers__fresh-start-join-layout">
                <div className="newbelievers__fresh-start-content">
                  <span className="newbelievers__fresh-start-eyebrow">Community</span>
                  <h2 id="newbelievers-fresh-start-title" className="newbelievers__fresh-start-title">
                    Join a Fresh Start Group
                  </h2>
                  <p className="newbelievers__fresh-start-lead">
                    You do not have to grow alone. Fresh Start is a welcoming space for new believers to learn, ask
                    questions, and build friendships with others who are starting the same journey with Jesus.
                  </p>
                  <a
                    href={FRESH_START_GROUP_URL}
                    className="newbelievers__cta newbelievers__cta--primary newbelievers__fresh-start-cta"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Join Fresh Start
                    <ExternalLink size={16} aria-hidden />
                  </a>
                </div>
                {FRESH_START_BG_IMAGE ? (
                  <div className="newbelievers__fresh-start-media">
                    <img
                      src={FRESH_START_BG_IMAGE}
                      alt="People embracing in community at NBCFC"
                      className="newbelievers__fresh-start-media-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : null}
              </div>
            </article>

            <article className="newbelievers__fresh-start-card newbelievers__fresh-start-card--about">
              <div className="newbelievers__fresh-start-icon-wrap" aria-hidden>
                <Sprout size={24} />
              </div>
              <h3 className="newbelievers__fresh-start-about-title">What is Fresh Start?</h3>
              <p className="newbelievers__fresh-start-text">
                Fresh Start is a group designed for new believers who want to grow in their relationship with Jesus and
                confidently navigate their new journey of faith.
              </p>
              <p className="newbelievers__fresh-start-text">
                Through biblical teaching, real conversations, and community, you&apos;ll discover what it means to follow
                Christ and build a strong foundation in Him.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--whatsapp" aria-labelledby="newbelievers-wa-title">
        <div className="newbelievers__container newbelievers__container--narrow">
          <div className="newbelievers__wa-card">
            <MessageCircle className="newbelievers__wa-icon" aria-hidden />
            <h2 id="newbelievers-wa-title" className="newbelievers__wa-title">
              Get devotions on WhatsApp
            </h2>
            <p className="newbelievers__section-text">
              Message our church number with the word <strong>SAVED</strong> to receive devotional content and helpful
              follow-up resources on WhatsApp.
            </p>
            <a
              href={WHATSAPP_SAVE_HREF}
              className="newbelievers__cta newbelievers__cta--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden />
              Open WhatsApp — type SAVED
            </a>
          </div>
        </div>
      </section>

      <section className="newbelievers__section" aria-labelledby="newbelievers-sermon-title">
        <div className="newbelievers__container">
          <span className="newbelievers__section-eyebrow">Watch</span>
          <h2 id="newbelievers-sermon-title" className="newbelievers__section-title">
            A message for you
          </h2>
          <p className="newbelievers__section-text newbelievers__section-text--center">
            Here is a message picked to encourage new believers in their first steps with Jesus.
          </p>

          {SERMON_VIDEO_ID ? (
            <div className="newbelievers__video-shell">
              <div className="newbelievers__video-ratio">
                {videoPlaying ? (
                  <iframe
                    title="Sermon for new believers"
                    src={`https://www.youtube-nocookie.com/embed/${SERMON_VIDEO_ID}?autoplay=1&rel=0`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="newbelievers__video"
                  />
                ) : (
                  <button
                    type="button"
                    className="newbelievers__video-facade"
                    onClick={() => setVideoPlaying(true)}
                    aria-label="Play the message for new believers"
                  >
                    <img
                      className="newbelievers__video-poster"
                      src={`https://i.ytimg.com/vi/${SERMON_VIDEO_ID}/maxresdefault.jpg`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="newbelievers__video-play" aria-hidden="true">
                      <Play size={30} fill="currentColor" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="newbelievers__video-fallback">
              <BookOpen className="newbelievers__fallback-icon" aria-hidden />
              <p className="newbelievers__section-text">
                Set <code className="newbelievers__code">NEXT_PUBLIC_NEW_BELIEVERS_SERMON_YOUTUBE_ID</code> to a YouTube
                video ID to embed your chosen sermon, or browse recent messages below.
              </p>
              <a
                href="https://www.youtube.com/live/1EAW3NFSG0g"
                className="newbelievers__cta newbelievers__cta--outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse sermons
                <ExternalLink size={16} aria-hidden />
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--steps" aria-labelledby="newbelievers-steps-title">
        <div className="newbelievers__container">
          <span className="newbelievers__section-eyebrow">Growth Track</span>
          <h2 id="newbelievers-steps-title" className="newbelievers__section-title">
            Grow with us
          </h2>
          <p className="newbelievers__section-text newbelievers__section-text--center">
            We want to help you grow in God. Here are practical steps you can take right away.
          </p>
          <ul className="newbelievers__steps-grid">
            {NEXT_STEPS.map(({ title, description, href, icon: Icon }) => (
              <li key={href} className="newbelievers__step-card">
                <div className="newbelievers__step-icon-wrap" aria-hidden>
                  <Icon size={22} />
                </div>
                <h3 className="newbelievers__step-title">{title}</h3>
                <p className="newbelievers__step-desc">{description}</p>
                <Link href={href} className="newbelievers__step-link">
                  Learn more
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--booklet" aria-labelledby="newbelievers-book-title">
        <div className="newbelievers__container newbelievers__container--narrow">
          <Sparkles className="newbelievers__book-icon" aria-hidden />
          <h2 id="newbelievers-book-title" className="newbelievers__section-title">
            Good News booklet
          </h2>
          <p className="newbelievers__section-text">
            The <strong>Good News</strong> booklet helps brand-new believers understand their new life in Christ. Download
            a copy below, or text <strong>SAVED</strong> on WhatsApp for devotional follow-up.
          </p>
          <a href={GOOD_NEWS_PDF} className="newbelievers__cta newbelievers__cta--outline" download="good-news-booklet.pdf" rel="noopener noreferrer">
            Download Good News (PDF)
            <ExternalLink size={16} aria-hidden />
          </a>
        </div>
      </section>
      </div>
    </div>
  );
}
