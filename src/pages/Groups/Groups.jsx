'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalytics } from '../../hooks/useAnalytics';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';
import './Groups.css';

const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const HERO_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1775129970/649124273_1310851751067554_1020972567060477500_n_avfip1.jpg';

/**
 * Single source of truth for small-group registration timing.
 * The page reads `opensAt` on the client and automatically swaps between
 * "closed / countdown" and "open / register" states.
 */
const REGISTRATION_STATUS = {
  quarterClosed: 2,
  quarterOpening: 3,
  // South Africa is UTC+2 (SAST). NBCFC is in Boksburg.
  opensAt: new Date('2026-07-26T00:00:00+02:00'),
  opensOnLabel: '26 July 2026',
  opensOnShort: '26 July',
  churchCenterUrl:
    'https://nbcfc.churchcenter.com/groups/unique?enrollment=open_signup%2Crequest_to_join&filter=enrollment',
};

/**
 * Live countdown to REGISTRATION_STATUS.opensAt. Returns null once the
 * registration is open (target ms <= 0).
 */
function useCountdown(targetDate) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = targetDate.getTime() - now;
  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, totalMs: diff };
}

function pad2(n) {
  return n < 10 ? `0${n}` : String(n);
}

/** Face-aware Cloudinary crop for group cards; passes through non-Cloudinary URLs unchanged. */
function getGroupCardImageUrl(rawUrl, width = 800) {
  if (!rawUrl || typeof rawUrl !== 'string') return rawUrl;
  const trimmed = rawUrl.trim();
  const match = trimmed.match(/^https?:\/\/res\.cloudinary\.com\/([^/]+)\/image\/upload\/(.+)$/i);
  if (!match) return trimmed;

  const [, cloudName, afterUpload] = match;
  const segments = afterUpload.split('/');
  const versionIndex = segments.findIndex((seg) => /^v\d+/.test(seg));
  const publicIdPath =
    versionIndex >= 0 ? segments.slice(versionIndex).join('/') : afterUpload;

  const transforms = `f_auto,q_auto:good,c_fill,g_auto:faces,ar_4:3,w_${width},dpr_auto`;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${publicIdPath}`;
}

function GroupCardImage({ src, alt }) {
  const isCloudinary = src.includes('res.cloudinary.com');
  if (!isCloudinary) {
    return (
      <img
        src={src}
        alt={alt}
        className="groups__modern-image groups__modern-image--fallback"
        loading="lazy"
        decoding="async"
      />
    );
  }

  const src480 = getGroupCardImageUrl(src, 480);
  const src640 = getGroupCardImageUrl(src, 640);
  const src960 = getGroupCardImageUrl(src, 960);

  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={src960} />
      <source media="(min-width: 640px)" srcSet={src640} />
      <img
        src={src480}
        srcSet={`${src480} 480w, ${src640} 640w, ${src960} 960w`}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 100vw"
        alt={alt}
        className="groups__modern-image"
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

const BENEFITS = [
  {
    title: 'Connect',
    description: 'Build real friendships with people who share your faith and walk through life together.',
  },
  {
    title: 'Grow',
    description: 'Study the Bible, pray, and grow in your relationship with God in a safe, supportive setting.',
  },
  {
    title: 'Serve',
    description: 'Discover your gifts and serve others—in the group and in the wider church and community.',
  },
  {
    title: 'Belong',
    description: 'Find your place at NBCFC. Small groups are where church becomes family.',
  },
];

const GROUP_TYPES = [
  {
    title: "Men's Groups",
    category: "Men",
    description: "Build brotherhood and grow in faith together with other men seeking God's purpose for their lives.",
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1753790172/2_gcnmaj.jpg',
  },
  {
    title: "Women's Groups",
    category: "Women",
    description: 'Connect with other women in a supportive environment of grace, growth, and authentic friendship.',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1753790177/1_sm8f8q.jpg',
  },
  {
    title: 'Student Groups',
    category: "Students",
    description: 'Find your place in a community of young people passionate about faith, friendship, and making a difference.',
    image: 'https://res.cloudinary.com/drto6ifro/image/upload/v1729067739/920639970088736_hnidxm.jpg',
  },
  {
    title: 'Marriage & Family',
    category: "Family",
    description: 'Strengthen your relationships and build a Christ-centered home together with other couples and families.',
    image: 'https://res.cloudinary.com/drto6ifro/image/upload/c_pad,b_gen_fill,ar_4:3/v1745310715/marriage_c01ivl.webp',
  },
  {
    title: 'Outreach',
    category: "Outreach",
    description: "Join us in making a difference in our community through acts of service, evangelism, and spreading God's love.",
    image: 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/59c92208-1711-4c9a-920f-b04e9e4c6edf/1E6A5818.jpg?content-type=image%2Fjpeg',
  },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Browse Groups',
    description: 'Explore available groups by type and interest to find your fit.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
  {
    step: 2,
    title: 'Sign Up Online',
    description: "Register for a group online in just a few clicks—it's quick and easy.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  },
  {
    step: 3,
    title: 'Show Up & Connect',
    description: 'Attend your group, meet new friends, and start your journey of growth!',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
];

const STORIES_OF_LIFE_CHANGE = [
  {
    quote:
      "My group has helped me develop a love for the word of God and form wonderful friendships with other ladies.",
    attribution: 'Natasha Fransman',
  },
  {
    quote:
      "It helped me see people grow and fall in love with the lost as we've gone out to minister to them",
    attribution: 'Jermaine Oliphant',
  },
];

const LEADER_TRAINING_CARDS = [
  {
    title: 'Vision & Values',
    description: 'Understand NBCFC vision, values, and how they shape healthy group life.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 12h8" />
        <path d="M8 16h8" />
      </svg>
    ),
  },
  {
    title: 'Facilitation Skills',
    description: 'Practical techniques for leading discussion, prayer, and group rhythms well.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
        <path d="M7 8h10" />
        <path d="M7 12h6" />
      </svg>
    ),
  },
  {
    title: 'Safety & Care',
    description: 'Guidelines for safeguarding, pastoral care, and creating safe spaces.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
      </svg>
    ),
  },
];

function Groups() {
  useAnalytics('Groups');

  // States
  const [faqOpenIndex, setFaqOpenIndex] = useState(-1);
  const [activeCategory, setActiveCategory] = useState('All Groups');
  const [activeLeaderTab, setActiveLeaderTab] = useState(0);

  // Mount-gate: prevents SSR/CSR hydration mismatch. Until we're on the
  // client we render the closed state — same as the server output.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Live registration state. Until mounted we treat it as closed so the
  // server-rendered HTML matches the first client render exactly.
  const isRegistrationOpen = mounted && Date.now() >= REGISTRATION_STATUS.opensAt.getTime();
  const countdown = useCountdown(REGISTRATION_STATUS.opensAt);

  const categories = ['All Groups', 'Men', 'Women', 'Students', 'Family', 'Outreach'];

  const filteredGroups = useMemo(() => {
    return GROUP_TYPES.filter((group) => {
      return activeCategory === 'All Groups' || group.category === activeCategory;
    });
  }, [activeCategory]);

  // FAQ items — depends on registration state at render time
  const faqItems = useMemo(() => {
    const q3 = isRegistrationOpen
      ? 'You can join a Small Group by visiting our Church Center registration page, selecting a group that fits your interests and schedule, and signing up.'
      : `Registration is currently closed for Quarter ${REGISTRATION_STATUS.quarterClosed}. Quarter ${REGISTRATION_STATUS.quarterOpening} sign-up opens on ${REGISTRATION_STATUS.opensOnLabel}. Until then, explore the group types below and note the one that fits you best.`;

    const q1 = isRegistrationOpen
      ? `Quarter ${REGISTRATION_STATUS.quarterOpening} registration is now open. Browse the group types below to find your fit, then register on Church Center.`
      : `Quarter ${REGISTRATION_STATUS.quarterClosed} registration is now closed. Quarter ${REGISTRATION_STATUS.quarterOpening} registration opens on ${REGISTRATION_STATUS.opensOnLabel}. Browse group types on this page to find your fit—then return on ${REGISTRATION_STATUS.opensOnShort} to sign up on Church Center.`;

    return [
      { question: 'When can I register for a Small Group?', answer: q1 },
      {
        question: 'What are Small Groups?',
        answer:
          'Small Groups are gatherings of people who meet regularly to grow spiritually, build relationships, and live in freedom.',
      },
      { question: 'How do I join a Small Group?', answer: q3 },
      {
        question: 'What happens during a Small Group meeting?',
        answer:
          'Meetings typically include time for connection, Bible study or discussion, prayer, and encouragement. Each group has its own rhythm and focus.',
      },
      {
        question: 'Can I start my own Small Group?',
        answer:
          'Yes, you can start any group if you are a member of our church and have attended small group leader training.',
      },
      {
        question: 'Can anyone join a Small Group?',
        answer:
          'Absolutely! Small Groups are open to everyone, regardless of age, background, or experience.',
      },
      {
        question: 'Are there age restrictions to Small Groups?',
        answer:
          'Most Small Groups are open to all ages, but some groups cater to specific age ranges or life stages (e.g., young adults, seniors, families).',
      },
    ];
  }, [isRegistrationOpen]);

  return (
    <div className="groups groups--modern">
      {/* Hero — Elevation-style */}
      <section className="groups__hero" aria-label="Small Groups">
        <div className="groups__hero-bg">
          <motion.img
            src={HERO_IMAGE}
            alt=""
            className="groups__hero-img"
            decoding="async"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.88 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <div className="groups__hero-overlay" />
        </div>
        <motion.div
          className="groups__hero-content"
          initial={heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <div className="groups__hero-left">
            <h1 className="groups__hero-title-premium">
              Small <span>Groups</span>
            </h1>
            <p className="groups__hero-subtitle-premium">
              Life isn't meant to be lived alone. Join a small group, build authentic relationships, and grow in your faith journey at NBCFC.
            </p>
            <div className="groups__hero-actions-premium">
              <Link href="#find-your-group" className="groups__btn-premium groups__btn-premium--solid">
                Find a Group
              </Link>
              <Link href="#how-it-works" className="groups__btn-premium groups__btn-premium--glass">
                How It Works
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <section
        className="groups__registration-banner"
        aria-labelledby="groups-registration-heading"
      >
        <div className="groups__container">
          <div className="groups__registration-banner-inner">
            <div className="groups__registration-banner-copy">
              <p className="groups__registration-banner-eyebrow">
                {isRegistrationOpen ? 'Registration open' : 'Registration update'}
              </p>
              <h2 id="groups-registration-heading" className="groups__registration-banner-title">
                {isRegistrationOpen ? (
                  <>Quarter {REGISTRATION_STATUS.quarterOpening} is open — register on Church Center</>
                ) : (
                  <>
                    Quarter {REGISTRATION_STATUS.quarterClosed} is closed — Quarter {REGISTRATION_STATUS.quarterOpening} opens soon
                  </>
                )}
              </h2>
              <p className="groups__registration-banner-lede">
                {isRegistrationOpen ? (
                  <>
                    Small Group sign-up for Quarter {REGISTRATION_STATUS.quarterOpening} is live. Browse the
                    group types below, choose the community that fits you, then register on Church Center.
                  </>
                ) : (
                  <>
                    Small Group sign-up for Quarter {REGISTRATION_STATUS.quarterClosed} has ended. If you missed this window,
                    you can still explore group types below and get ready for Quarter {REGISTRATION_STATUS.quarterOpening}.
                  </>
                )}
              </p>
            </div>

            <div className="groups__registration-banner-status" role="list" aria-label="Registration status">
              <div
                className={`groups__registration-status ${isRegistrationOpen ? 'groups__registration-status--open' : 'groups__registration-status--closed'}`}
                role="listitem"
              >
                <div className="groups__registration-status-body">
                  <span
                    className={`groups__registration-status-pill ${isRegistrationOpen ? 'groups__registration-status-pill--open' : 'groups__registration-status-pill--closed'}`}
                  >
                    {isRegistrationOpen ? 'Open Now' : 'Closed'}
                  </span>
                  <span className="groups__registration-status-label">Quarter {REGISTRATION_STATUS.quarterOpening}</span>
                  <strong className="groups__registration-status-value">
                    {isRegistrationOpen
                      ? 'Registrations are open'
                      : 'Registrations closed'}
                  </strong>
                  <p className="groups__registration-status-note">
                    {isRegistrationOpen
                      ? 'Sign up any time while the window is open.'
                      : 'Sign-up for this quarter is no longer available.'}
                  </p>
                </div>
              </div>

              {!isRegistrationOpen && (
                <div className="groups__registration-status groups__registration-status--upcoming" role="listitem">
                  <div className="groups__registration-status-body">
                    <span className="groups__registration-status-pill groups__registration-status-pill--upcoming">
                      Opens {REGISTRATION_STATUS.opensOnShort}
                    </span>
                    <span className="groups__registration-status-label">Quarter {REGISTRATION_STATUS.quarterOpening}</span>
                    <strong className="groups__registration-status-value">Registration opens {REGISTRATION_STATUS.opensOnLabel}</strong>
                    {countdown && (
                      <div
                        className="groups__registration-status-countdown"
                        aria-label={`Time until registration opens: ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds`}
                      >
                        <span className="groups__registration-status-countdown-label">Opens in</span>
                        <span className="groups__registration-status-countdown-value">
                          {countdown.days}<small>d</small> {pad2(countdown.hours)}<small>h</small> {pad2(countdown.minutes)}<small>m</small> {pad2(countdown.seconds)}<small>s</small>
                        </span>
                      </div>
                    )}
                    <p className="groups__registration-status-note">
                      Return on {REGISTRATION_STATUS.opensOnShort} to register on Church Center.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="groups__registration-banner-foot">
              {isRegistrationOpen ? (
                <>
                  <p className="groups__registration-banner-tip">
                    <strong>Ready to join?</strong> Registration is open. Pick a group from the list below or go
                    straight to Church Center to sign up.
                  </p>
                  <a
                    href={REGISTRATION_STATUS.churchCenterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="groups__registration-banner-cta groups__registration-banner-cta--open"
                  >
                    Register on Church Center
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
                  </a>
                </>
              ) : (
                <>
                  <p className="groups__registration-banner-tip">
                    <strong>What to do now:</strong> browse the group types below, choose the community that fits you,
                    then return on <strong>{REGISTRATION_STATUS.opensOnShort}</strong> to register on Church Center.
                  </p>
                  <Link href="#find-your-group" className="groups__registration-banner-cta">
                    Browse group types
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="groups__main">
        {/* Intro */}
        <motion.section
          id="about-groups"
          className="groups__section groups__intro"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container groups__intro-grid">
            <div className="groups__intro-main">
              <h2 className="groups__section-title">Community at NBCFC</h2>
              <p className="groups__section-intro">
                Small groups are the heartbeat of connection at NBCFC. Whether you’re new or have been around for years,
                there’s a place for you to belong, grow, and serve alongside others who care about you.
              </p>
            </div>
            <aside className="groups__intro-card groups__intro-card--status">
              <div className="groups__intro-card-status">
                <span
                  className={`groups__intro-card-label ${isRegistrationOpen ? 'groups__intro-card-label--open' : 'groups__intro-card-label--closed'}`}
                >
                  Quarter {isRegistrationOpen ? REGISTRATION_STATUS.quarterOpening : REGISTRATION_STATUS.quarterClosed} ·{' '}
                  {isRegistrationOpen ? 'Open' : 'Closed'}
                </span>
                <p className="groups__intro-card-text">
                  {isRegistrationOpen ? (
                    <>
                      Browse available groups and find your community. Sign up below.
                    </>
                  ) : (
                    <>
                      Quarter {REGISTRATION_STATUS.quarterOpening} opens on{' '}
                      <strong>{REGISTRATION_STATUS.opensOnLabel}</strong>.
                    </>
                  )}
                </p>
              </div>
              {!isRegistrationOpen && (
                <Link href="#groups-registration-heading" className="groups__intro-card-link">
                  See registration update
                </Link>
              )}
            </aside>
          </div>
        </motion.section>

        {/* Benefits */}
        <motion.section
          id="why-join"
          className="groups__section groups__benefits"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="groups__container">
            <h2 className="groups__section-title">Why Join a Group?</h2>
            <ul className="groups__benefits-grid">
              {BENEFITS.map((item, i) => (
                <motion.li
                  key={item.title}
                  className="groups__benefit-card"
                  variants={fadeUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <span className="groups__benefit-index">0{i + 1}</span>
                  <h3 className="groups__benefit-title">{item.title}</h3>
                  <p className="groups__benefit-desc">{item.description}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* How It Works */}
        <motion.section
          id="how-it-works"
          className="groups__section groups__how-modern"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="groups__container">
            <h2 className="groups__section-title">How It Works</h2>
            <ul className="groups__how-modern-grid">
              {HOW_IT_WORKS.map((item, i) => (
                <motion.li
                  key={item.step}
                  className="groups__how-modern-card"
                  variants={fadeUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="groups__how-modern-step">{item.step}</div>
                  <div className="groups__how-icon-wrap">{item.icon}</div>
                  <h3 className="groups__how-title">{item.title}</h3>
                  <p className="groups__how-desc">{item.description}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Find Your Group */}
        <motion.section
          id="find-your-group"
          className="groups__section groups__find-modern"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container">
            <div className="groups__find-heading">
              <h2 className="groups__section-title">Find Your Group</h2>
              <p className="groups__section-intro">
                {isRegistrationOpen ? (
                  <>
                    Browse group types below to find your fit. Quarter {REGISTRATION_STATUS.quarterOpening} registration
                    is <strong>now open</strong>.
                  </>
                ) : (
                  <>
                    Browse group types below to find your fit. Registration for Quarter {REGISTRATION_STATUS.quarterOpening}{' '}
                    opens on <strong>{REGISTRATION_STATUS.opensOnLabel}</strong> — sign-up on Church Center will be available then.
                  </>
                )}
              </p>
            </div>

            <div className="groups__filter-container">
              <div className="groups__filter-scroll">
                <div className="groups__filter-bar" role="tablist" aria-label="Filter groups by category">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      className={`groups__filter-btn ${activeCategory === cat ? 'active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="groups__modern-grid">
              {filteredGroups.map((group) => (
                <motion.article
                  key={group.title}
                  className="groups__modern-card"
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="groups__modern-image-wrap">
                    <GroupCardImage src={group.image} alt={`${group.title} — NBCFC small group`} />
                    <div className="groups__modern-category-tag">{group.category}</div>
                  </div>
                  <div className="groups__modern-card-body">
                    <h3 className="groups__modern-card-title">{group.title}</h3>
                    <p className="groups__modern-card-text">{group.description}</p>
                  </div>
                </motion.article>
              ))}
              {filteredGroups.length === 0 && (
                <div className="groups__no-results">
                  <p>No groups in this category yet. Try another filter or browse all groups on Church Center.</p>
                </div>
              )}
            </div>

            {isRegistrationOpen ? (
              <div className="groups__church-center-cta groups__church-center-cta--open">
                <div className="groups__church-center-open" role="status">
                  <span className="groups__church-center-open-pill">Open Now</span>
                  <p className="groups__church-center-open-title">
                    Quarter {REGISTRATION_STATUS.quarterOpening} registration is open
                  </p>
                  <p className="groups__church-center-open-text">
                    Browse available groups and sign up on Church Center. Spots fill on a first-come basis, so don't wait.
                  </p>
                </div>
                <a
                  href={REGISTRATION_STATUS.churchCenterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="groups__church-center-btn"
                >
                  Register on Church Center
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
                </a>
                <p className="groups__church-center-note">
                  You'll be taken to Church Center.
                </p>
              </div>
            ) : (
              <div className="groups__church-center-cta groups__church-center-cta--closed">
                <div className="groups__church-center-closed" role="status">
                  <p className="groups__church-center-closed-title">
                    Registration opens {REGISTRATION_STATUS.opensOnLabel}
                  </p>
                  <p className="groups__church-center-closed-text">
                    Quarter {REGISTRATION_STATUS.quarterClosed} sign-up has closed. Church Center registration for
                    Quarter {REGISTRATION_STATUS.quarterOpening} will be available from {REGISTRATION_STATUS.opensOnShort}.
                  </p>
                  {countdown && (
                    <div
                      className="groups__church-center-countdown"
                      aria-label={`Time until registration opens: ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds`}
                    >
                      <span className="groups__church-center-countdown-label">Opens in</span>
                      <div className="groups__church-center-countdown-grid">
                        <div className="groups__church-center-countdown-cell">
                          <span className="groups__church-center-countdown-value">{countdown.days}</span>
                          <span className="groups__church-center-countdown-unit">days</span>
                        </div>
                        <div className="groups__church-center-countdown-cell">
                          <span className="groups__church-center-countdown-value">{pad2(countdown.hours)}</span>
                          <span className="groups__church-center-countdown-unit">hrs</span>
                        </div>
                        <div className="groups__church-center-countdown-cell">
                          <span className="groups__church-center-countdown-value">{pad2(countdown.minutes)}</span>
                          <span className="groups__church-center-countdown-unit">min</span>
                        </div>
                        <div className="groups__church-center-countdown-cell">
                          <span className="groups__church-center-countdown-value">{pad2(countdown.seconds)}</span>
                          <span className="groups__church-center-countdown-unit">sec</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <Link href="/contact" className="groups__church-center-btn groups__church-center-btn--secondary">
                  Questions? Contact us
                </Link>
                <p className="groups__church-center-note">
                  Need help choosing a group before registration opens? Our team is happy to point you in the right direction.
                </p>
              </div>
            )}
          </div>
        </motion.section>

        {/* Small Group Leaders Portal */}
        <motion.section
          id="leaders-training"
          className="groups__section groups__portal-section"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container">
            <div className="groups__portal-layout">
              <div className="groups__portal-vision">
                <h2 className="groups__section-title" style={{ textAlign: 'left' }}>Leadership Portal</h2>
                <p className="groups__section-intro" style={{ textAlign: 'left', marginLeft: 0 }}>
                  Get equipped to lead with confidence. Learn our values, tools, and best practices for building healthy, growing groups.
                </p>
                <div className="groups__portal-cta-box">
                  <h3>Ready to Lead?</h3>
                  <p>Take the next step in your leadership journey by attending our next training session.</p>
                  <a
                    href="https://nbcfc.churchcenter.com/registrations/events/3742192"
                    className="groups__portal-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Register for Training
                  </a>
                </div>
              </div>
              <div className="groups__portal-tabs">
                {LEADER_TRAINING_CARDS.map((card, index) => {
                  const isActive = activeLeaderTab === index;
                  return (
                    <div key={card.title} className={`groups__portal-tab ${isActive ? 'active' : ''}`}>
                      <button 
                        className="groups__portal-tab-trigger"
                        onClick={() => setActiveLeaderTab(isActive ? -1 : index)}
                      >
                        <div className="groups__portal-tab-header">
                          <span className="groups__portal-tab-icon">
                            {isActive ? <Check size={18} /> : card.icon}
                          </span>
                          <span className="groups__portal-tab-title">{card.title}</span>
                        </div>
                        <ChevronRight className={`groups__portal-tab-chevron ${isActive ? 'rotated' : ''}`} size={20} />
                      </button>
                      <AnimatePresence>
                        {isActive && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="groups__portal-tab-content"
                          >
                            <div className="groups__portal-tab-inner">
                              <p>{card.description}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Stories of Life Change */}
        <motion.section
          id="stories-of-life-change"
          className="groups__section groups__stories"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container">
            <h2 className="groups__stories-title">Stories of Life Change</h2>
            <div className="groups__stories-grid">
              {STORIES_OF_LIFE_CHANGE.map((story) => (
                <article key={story.attribution} className="groups__stories-card">
                  <p className="groups__stories-quote">"{story.quote}"</p>
                  <p className="groups__stories-attribution">— {story.attribution}.</p>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Frequently Asked Questions */}
        <motion.section
          id="faq"
          className="groups__section groups__faq"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="groups__container">
            <h2 className="groups__faq-title">Frequently Asked Questions</h2>
            <p className="groups__faq-subtitle">
              Everything you need to know about joining our small groups.
            </p>
            <div className="groups__faq-list">
              {faqItems.map((item, index) => {
                const isOpen = faqOpenIndex === index;
                return (
                  <article key={item.question} className={`groups__faq-item ${isOpen ? 'groups__faq-item--open' : ''}`}>
                    <button
                      type="button"
                      className="groups__faq-trigger"
                      onClick={() => setFaqOpenIndex(isOpen ? -1 : index)}
                    >
                      <span className="groups__faq-question">{item.question}</span>
                      <ChevronDown className={`groups__faq-chevron ${isOpen ? 'rotated' : ''}`} size={20} />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="groups__faq-answer-wrap"
                        >
                          <p className="groups__faq-answer">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          id="get-started"
          className="groups__section groups__cta-section"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="groups__container">
            <h2 className="groups__section-title">Ready to Find Your Group?</h2>
            <p className="groups__section-intro">
              Questions before you sign up? Our team is happy to help.
            </p>
            <div className="groups__cta-actions">
              <Link href="/contact" className="groups__cta-btn groups__cta-btn--primary">
                Contact Us
              </Link>
              <Link href="/growth-track" className="groups__cta-btn groups__cta-btn--secondary">
                Growth Track
              </Link>
            </div>
          </div>
        </motion.section>
      </div>

    </div>
  );
}

export default Groups;
