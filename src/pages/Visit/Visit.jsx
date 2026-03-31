// Programmer by Thapza
'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Visit.css';

/* ── Next stream: Sundays 10:30 AM & 5:00 PM (CAT) ───────────────── */
function getNextStream() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const min = now.getMinutes();
  const todayMinutes = hour * 60 + min;
  const ten30 = 10 * 60 + 30;
  const seventeen00 = 17 * 60 + 0;
  let next = null;
  for (let d = 0; d <= 14; d++) {
    const dDate = new Date(now);
    dDate.setDate(now.getDate() + d);
    const isSunday = dDate.getDay() === 0;
    if (!isSunday) continue;
    for (const [label, minutes] of [['10:30 AM', ten30], ['5:00 PM', seventeen00]]) {
      const streamAt = new Date(dDate);
      streamAt.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
      if (streamAt.getTime() > now.getTime()) {
        const hoursUntil = (streamAt.getTime() - now.getTime()) / (1000 * 60 * 60);
        next = {
          date: streamAt,
          label,
          title: label === '5:00 PM' ? 'Revival Service' : 'Sunday Celebration',
          hoursUntil: Math.round(hoursUntil * 10) / 10,
        };
        return next;
      }
    }
  }
  return next;
}

function extractYouTubeId(urlOrId) {
  if (!urlOrId) return null;
  const s = String(urlOrId).trim();
  const match = s.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return match ? match[1] : (s.length < 20 ? s : null);
}

/* ── Local animation variants ───────────────────────────────────── */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

/* ── Constants ──────────────────────────────────────────────────── */
const SECTION_IDS = [
  'first-time',
  'in-person',
  'online',
  'service-times',
  'office-hours',
  'faq',
  'contact',
  'quick-links',
];

const navItems = [
  { id: 'first-time',    label: 'First Time?'   },
  { id: 'in-person',     label: 'In-Person'     },
  { id: 'online',        label: 'Online'        },
  { id: 'service-times', label: 'Service Times' },
  { id: 'office-hours',  label: 'Office Hours'  },
  { id: 'faq',           label: 'FAQ'           },
  { id: 'contact',       label: 'Contact'       },
  { id: 'quick-links',   label: 'Quick Links'   },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=5+Huckleberry+Road+Freeway+Park+Boksburg+South+Africa';

const HERO_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773058601/621462179_1276431744509555_6468373231994034278_n_vi5caw.jpg';

const WHAT_TO_EXPECT = [
  {
    title: 'Come as You Are',
    body: 'No dress code. Come in jeans, a dress, or whatever makes you comfortable. We care about you — not what you wear.',
  },
  {
    title: 'Service Length',
    body: 'Our services are about 90 minutes — dynamic praise and worship, a Bible-based sermon, and time to connect.',
  },
  {
    title: 'Free Parking',
    body: 'We have free on-site parking available. Our friendly parking Dream Team will guide you in.',
  },
  {
    title: 'A Warm Welcome',
    body: 'After you park, head to our Guest Experience Center where our team will welcome you, answer questions, and help you with your first visit.',
  },
  {
    title: 'Stay After',
    body: 'Stick around after the service. Grab a coffee and meet people.',
  },
];

const FIRST_TIME_JOURNEY = [
  {
    id: 'parking',
    shortLabel: 'Parking',
    title: 'Parking',
    body: 'When you arrive, pull into our on-site parking. Our friendly parking Dream Team will guide you to a spot and help you find the main entrance.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773063708/608767060_1257791169706946_3034767653433058577_n_lm44zi.jpg',
    imageAlt: 'Parking area and outside of NBCFC building',
  },
  {
    id: 'guest-experience',
    shortLabel: 'Guest Experience',
    title: 'Guest Experience Center',
    body: 'From the parking lot, follow the signage to our Guest Experience Center. Our team will welcome you, help you check in, and answer any questions about your first visit.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773063713/616643243_1270823448403718_6542336450287749569_n_beh2fk.jpg',
    imageAlt: 'Guest Experience area where first-time visitors are welcomed',
  },
  {
    id: 'kids-checkin',
    shortLabel: 'Kids Check-In',
    title: 'NBCFC Kids Check-In',
    body: 'If you have children, our team will walk you to NBCFC Kids for secure, easy check-in. Your kids are VIPs at NBCFC and will enjoy a safe, fun, Bible-centered programme.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773063702/595779765_1239892668163463_8328707111840077938_n_xupb5y.jpg',
    imageAlt: 'NBCFC Kids check-in area',
  },
  {
    id: 'service',
    shortLabel: 'The Service',
    title: 'The Service',
    body: 'Head into the auditorium for dynamic praise and worship, a Bible-based sermon, and an atmosphere of faith and expectation.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773063725/634373181_1295173099302086_7429197246636377577_n_tt8svd.jpg',
    imageAlt: 'NBCFC auditorium during worship',
  },
  {
    id: 'coffee-community',
    shortLabel: 'Coffee & Community',
    title: 'Coffee & Community',
    body: 'After the service, stop by WestSide Coffee or our foyer spaces to grab a drink, meet new people, and connect with the NBCFC family.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773063730/637494314_1295173565968706_5620335037180879423_n_yewvaw.jpg',
    imageAlt: 'WestSide Coffee area at NBCFC',
  },
];

const SERVICE_TIMES = [
  { label: 'Sunday — 8:30 AM',  note: 'In-Person only'                                  },
  { label: 'Sunday — 10:30 AM', note: 'In-Person & Online (YouTube · Facebook Live)'    },
  { label: 'Sunday — 5:00 PM',  note: 'In-Person & Online (YouTube · Facebook Live)'    },
  { label: 'Friday — 7:00 PM',  note: '418 Youth Night'                                 },
];

const OFFICE_HOURS = [
  { label: 'Mon–Thu Office', note: '8:00 AM – 4:00 PM' },
];

const FAQS = [
  {
    q: 'Do I need to be a Christian to attend?',
    a: 'Absolutely not. Everyone is welcome — whether you\'re exploring faith for the first time, returning after a long break, or have been a believer for years. There\'s no pressure, no judgment.',
  },
  {
    q: 'What should I wear?',
    a: 'Come as you are. Our congregation is casual — you\'ll see everything from jeans to suits. We care about you showing up, not what you show up in.',
  },
  {
    q: 'How long is a service?',
    a: 'Services are roughly 90 minutes — dynamic praise and worship followed by a Bible-based sermon. We try to be respectful of your time.',
  },
  {
    q: 'Is there parking available?',
    a: 'Yes! Free on-site parking is available at our Freeway Park campus. Our Dream Team will be in the parking lot to help guide you in.',
  },
  {
    q: 'What about my children?',
    a: 'NBCFC Kids runs during every Sunday service for children from babies through to primary school. It\'s safe, fun, and age-appropriate. You can drop them off before the service starts.',
  },
  {
    q: 'What if I\'m not sure what I believe?',
    a: 'That\'s completely okay — many people in our church started exactly there. Come, listen, ask questions, and take your time. No one will pressure you into anything.',
  },
  {
    q: 'Can I watch online first?',
    a: 'Yes! Our 10:30 AM and 5:00 PM Sunday services stream live on YouTube and Facebook. Check out a service from home before coming in person — no sign-up needed.',
  },
];

/* Fallback when /api/google-reviews is unavailable; replace with real reviews in src/data/google-reviews.js */
const TESTIMONIALS_FALLBACK = [
  { name: 'Thandi M.', text: 'I was so nervous my first Sunday. Within five minutes I felt completely at home. The people here genuinely care about you.' },
  { name: 'Marco V.', text: "NBCFC doesn't feel like church. It feels like family. The worship is incredible and the messages are so relevant to real life." },
  { name: 'Priya S.', text: "I came in skeptical and left with hope. The message spoke directly to what I was going through. I've been coming every Sunday since." },
];

const QUICK_LINKS = [
  { label: 'About NBCFC',   href: '/about'       },
  { label: 'Give Online',   href: '/giving'      },
  { label: 'Events',        href: '/events'      },
  { label: 'Watch Live',    href: '/streaming'   },
  { label: 'Growth Track',  href: '/growth-track'  },
  { label: 'Small Groups',  href: '/small-groups' },
];

/* ── Component ──────────────────────────────────────────────────── */
function Visit() {
  const [activeId, setActiveId] = useState(SECTION_IDS[0]);
  const [pastHero, setPastHero] = useState(false);
  const [openFaq, setOpenFaq]   = useState(null);
  const [testimonials, setTestimonials] = useState(TESTIMONIALS_FALLBACK);
  const [notificationOn, setNotificationOn] = useState(false);
  const [activeJourneyStep, setActiveJourneyStep] = useState(FIRST_TIME_JOURNEY[0].id);
  const [sundayVideo, setSundayVideo] = useState(null);

  const nextStream = useMemo(getNextStream, []);

  useEffect(() => {
    fetch('/api/google-reviews', { cache: 'no-cache' })
      .then((res) => res.ok ? res.json() : null)
      .then((data) => Array.isArray(data) && data.length > 0 && setTestimonials(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-journey-step-id');
            if (id) setActiveJourneyStep(id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.2 }
    );

    FIRST_TIME_JOURNEY.forEach((step) => {
      const el = document.querySelector(`[data-journey-step-id="${step.id}"]`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/youtube?action=latest&maxResults=20', { cache: 'no-cache' });
        const data = await res.json();
        const videos = Array.isArray(data.videos) ? data.videos : [];
        const keyword = 'sunday celebration';
        const match = videos.find((v) => {
          const text = `${v?.title || ''} ${v?.description || ''}`.toLowerCase();
          return text.includes(keyword);
        });
        if (match) setSundayVideo(match);
      } catch {
        // fail silently – section will fall back to schedule card
      }
    })();
  }, []);

  useEffect(() => {
    const check = () => {
      const hero = document.querySelector('.visit__hero');
      if (!hero) return;
      setPastHero(hero.getBoundingClientRect().bottom < 0);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id); });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  return (
    <div className="visit">

      {/* ── Timeline Nav ──────────────────────────────────────── */}
      <nav
        className={`visit-timeline-nav ${pastHero ? 'visit-timeline-nav--visible' : ''}`}
        aria-label="Visit page sections"
      >
        <h2 className="visit-timeline-nav__title">Visit</h2>
        <div className="visit-timeline-nav__line" aria-hidden="true" />
        <ul className="visit-timeline-nav__list">
          {navItems.map((item) => (
            <li key={item.id} className="visit-timeline-nav__item">
              <button
                type="button"
                className={`visit-timeline-nav__link ${activeId === item.id ? 'visit-timeline-nav__link--active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                <span className="visit-timeline-nav__dot" aria-hidden="true" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="visit__main">

        {/* ── HERO ────────────────────────────────────────────── */}
        <section className="visit__hero" aria-label="Plan your visit">
          <div className="visit__hero-bg" aria-hidden="true">
            <motion.img
              src={HERO_IMAGE}
              alt=""
              className="visit__hero-img"
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.4 }}
              transition={{ duration: 1.3, ease: 'easeOut' }}
            />
          </div>
          <div className="visit__hero-overlay" aria-hidden="true" />
          <motion.div
            className="visit__hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="visit__hero-text">
              <h1 className="visit__hero-title">Plan Your Visit</h1>
              <p className="visit__hero-subtitle">
                We meet every Sunday at 8:30 AM, 10:30 AM &amp; 5:00 PM.<br className="visit__hero-br" />
                Join us in person or watch online from anywhere in the world.
              </p>
            </div>
            <div className="visit__hero-actions">
              <button
                type="button"
                className="visit__cta visit__cta--secondary"
                onClick={() => scrollTo('in-person')}
              >
                Get Directions
              </button>
            </div>
          </motion.div>
        </section>

        <section className="visit__service-strip" aria-label="Service times">
          <div className="visit__service-strip-inner">
            <span className="visit__service-strip-label">Service Times</span>
            <span className="visit__service-strip-times">
              Sunday — 8:30 AM · 10:30 AM · 5:00 PM
            </span>
          </div>
        </section>

        <div className="visit__container">

          {/* ── WHAT TO EXPECT ──────────────────────────────── */}
          <motion.section
            id="first-time"
            className="visit__section"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="visit__section-eyebrow">First Time?</span>
            <h2 className="visit__section-title">What to Expect</h2>
            <p className="visit__section-intro">
              We know visiting a new church can feel nerve-wracking. Here's everything you need to know before you walk through our doors.
            </p>
            <div className="visit__expect-grid">
              {WHAT_TO_EXPECT.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="visit__expect-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                >
                  <h3 className="visit__expect-title">{item.title}</h3>
                  <p className="visit__expect-body">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="first-time-journey"
            className="visit__section visit__journey"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <span className="visit__section-eyebrow">First-Time Visitors</span>
            <h2 className="visit__section-title">Your First-Time Journey</h2>
            <p className="visit__section-intro">
              From parking to coffee, here&apos;s what your first Sunday at NBCFC looks like.
            </p>

            <div className="visit__journey-steps">
              {FIRST_TIME_JOURNEY.map((step, index) => (
                <motion.div
                  key={step.id}
                  className={`visit__journey-step ${
                    activeJourneyStep === step.id ? 'visit__journey-step--active' : ''
                  }`}
                  data-journey-step-id={step.id}
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
                >
                  <div className="visit__journey-media">
                    <img src={step.image} alt={step.imageAlt} loading="lazy" />
                  </div>
                  <div className="visit__journey-content">
                    <div className="visit__journey-step-label">
                      <span className="visit__journey-step-tag">{step.shortLabel}</span>
                    </div>
                    <h3 className="visit__journey-step-title">{step.title}</h3>
                    <p className="visit__journey-step-body">{step.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ── IN-PERSON ───────────────────────────────────── */}
          <motion.section
            id="in-person"
            className="visit__section"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="visit__section-title">Joining Us In-Person</h2>
            <p className="visit__section-intro">
              We'd love to welcome you at our campus in Boksburg. Whether it's your first time or you've been
              coming for years — there's a place for you here.
            </p>

            <div className="visit__location-grid">
              <div className="visit__address-card">
                <strong>New Beginnings Christian Family Church</strong>
                <p>5 Huckleberry Road, Freeway Park<br />Boksburg, South Africa 1459</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="visit__cta visit__cta--outline"
                  style={{ marginTop: '1.25rem', alignSelf: 'flex-start' }}
                >
                  Get Directions →
                </a>
              </div>
              <div className="visit__map-embed">
                <iframe
                  title="NBCFC Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.432!2d28.2301!3d-26.2165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95131b2a6b3c1b%3A0x0!2s5+Huckleberry+Rd%2C+Freeway+Park%2C+Boksburg%2C+1459!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </motion.section>

          {/* ── Testimonials (Google reviews) ────────────────── */}
          <section className="visit__section">
            <div className="visit__testimonials">
              {testimonials.map((t) => (
                <div key={`${t.name}-${t.text?.slice(0, 24)}`} className="visit__testimonial">
                  <p className="visit__testimonial-text">"{t.text}"</p>
                  <span className="visit__testimonial-name">— {t.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ── ONLINE ──────────────────────────────────────── */}
          <motion.section
            id="online"
            className="visit__section"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="visit__section-title">Watch Online</h2>
            <p className="visit__section-intro">
              Can't make it in person? Join our Sunday Celebration services live at 10:30 AM and 5:00 PM — or
              watch recordings anytime on YouTube and Facebook.
            </p>

            {/* Upcoming stream card driven by YouTube RSS feed + next schedule */}
            <div className="visit__youtube-embed visit__youtube-embed--placeholder">
              {(() => {
                const videoId = sundayVideo ? extractYouTubeId(sundayVideo.videoUrl || sundayVideo.id) : null;
                if (videoId) {
                  return (
                    <div className="visit__stream-video">
                      <div className="visit__stream-video-frame">
                        <iframe
                          title={sundayVideo.title || 'Sunday Celebration | NBCFC'}
                          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                      <div className="visit__stream-video-meta">
                        <h3 className="visit__stream-video-title">
                          {sundayVideo.title || 'Sunday Celebration'}
                        </h3>
                        <p className="visit__stream-video-subtitle">Sunday Celebration | NBCFC</p>
                      </div>
                    </div>
                  );
                }

                if (nextStream) {
                  return (
                    <div className="visit__stream-upcoming">
                      <span className="visit__stream-upcoming-badge">LIVE</span>
                      <h3 className="visit__stream-upcoming-title">
                        <span className="visit__stream-upcoming-title-top">WELCOME TO OUR</span>
                        <span className="visit__stream-upcoming-title-main">{nextStream.title.toUpperCase()}</span>
                      </h3>
                      <div className="visit__stream-upcoming-meta">
                        <span className="visit__stream-upcoming-waves" aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z"/><path d="M12 6v6l4 2"/></svg>
                        </span>
                        <div className="visit__stream-upcoming-countdown">
                          <span className="visit__stream-upcoming-live-in">
                            {nextStream.hoursUntil < 24
                              ? `Live in ${Math.round(nextStream.hoursUntil)} hours`
                              : `Live in ${Math.round(nextStream.hoursUntil / 24)} days`}
                          </span>
                          <time dateTime={nextStream.date.toISOString()} className="visit__stream-upcoming-datetime">
                            {nextStream.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} at {nextStream.label}
                          </time>
                        </div>
                        <button
                          type="button"
                          onClick={() => setNotificationOn((on) => !on)}
                          className={`visit__stream-notify-btn ${notificationOn ? 'visit__stream-notify-btn--on' : ''}`}
                          aria-label={notificationOn ? 'Notification on' : 'Notify me'}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                          {notificationOn ? 'Notification on' : 'Notify me'}
                        </button>
                      </div>
                      <p className="visit__stream-upcoming-channel">{nextStream.title} | NBCFC</p>
                    </div>
                  );
                }

                return (
                  <div className="visit__stream-placeholder" aria-hidden="true">
                    <span className="visit__stream-placeholder-icon">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                    </span>
                    <p className="visit__stream-placeholder-text">Watch live or catch up on past services</p>
                  </div>
                );
              })()}
              <div className="visit__youtube-caption">
                Live Sundays at 10:30 AM &amp; 5:00 PM (CAT) · Replays available after
              </div>
            </div>

            <div className="visit__online-links">
              <a
                href="https://www.youtube.com/@NBCFConline"
                target="_blank"
                rel="noopener noreferrer"
                className="visit__platform-btn visit__platform-btn--youtube"
              >
                <svg className="visit__platform-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                Watch on YouTube
              </a>
              <a
                href="https://www.facebook.com/nbcfccitychurch"
                target="_blank"
                rel="noopener noreferrer"
                className="visit__platform-btn visit__platform-btn--facebook"
              >
                <span className="visit__platform-icon" aria-hidden="true">f</span>
                Watch on Facebook
              </a>
              <a href="/streaming" className="visit__platform-btn visit__platform-btn--stream">
                <svg className="visit__platform-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                Streaming Page
              </a>
            </div>
          </motion.section>

          {/* ── SERVICE TIMES ────────────────────────────────── */}
          <motion.section
            id="service-times"
            className="visit__section"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="visit__section-title">Service Times</h2>
            <div className="visit__times">
              {SERVICE_TIMES.map(({ label, note }) => (
                <div key={label} className="visit__time-block">
                  <strong>{label}</strong>
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="office-hours"
            className="visit__section visit__section--office"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="visit__section-title">Office Hours</h2>
            <div className="visit__times">
              {OFFICE_HOURS.map(({ label, note }) => (
                <div key={label} className="visit__time-block">
                  <strong>{label}</strong>
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ── FAQ ─────────────────────────────────────────── */}
          <motion.section
            id="faq"
            className="visit__section"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 className="visit__section-title">Common Questions</h2>
            <p className="visit__section-intro">
              Everything you've wondered but haven't asked yet.
            </p>
            <div className="visit__faq-list" role="list">
              {FAQS.map((faq, i) => (
                <div key={i} className={`visit__faq-item ${openFaq === i ? 'visit__faq-item--open' : ''}`} role="listitem">
                  <button
                    type="button"
                    className="visit__faq-question"
                    onClick={() => toggleFaq(i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`visit-faq-answer-${i}`}
                    id={`visit-faq-question-${i}`}
                  >
                    <span>{faq.q}</span>
                    <span className="visit__faq-icon" aria-hidden="true">
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        id={`visit-faq-answer-${i}`}
                        className="visit__faq-answer"
                        role="region"
                        aria-labelledby={`visit-faq-question-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <p>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ── CONTACT ─────────────────────────────────────── */}
          <motion.section
            id="contact"
            className="visit__section"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="visit__section-title">Get in Touch</h2>
            <p className="visit__section-intro">
              Have a question before you visit? We're happy to help.
            </p>
            <div className="visit__contact-block">
              <div className="visit__contact-row">
                <span className="visit__contact-label">Email</span>
                <a href="mailto:admin@nbcfc.org.za" className="visit__contact-link">admin@nbcfc.org.za</a>
              </div>
              <div className="visit__contact-row">
                <span className="visit__contact-label">WhatsApp</span>
                <div className="visit__contact-value">
                  <a
                    href="https://wa.me/27824888582?text=Hi%20NBCFC%2C%20I%27d%20love%20to%20plan%20a%20visit."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="visit__contact-whatsapp-btn"
                  >
                    Chat with us on WhatsApp
                  </a>
                  <span className="visit__contact-note">
                    Tap to send us a WhatsApp message.
                  </span>
                </div>
              </div>
              <div className="visit__contact-row">
                <span className="visit__contact-label">Address</span>
                <span>5 Huckleberry Road, Freeway Park, Boksburg, 1459</span>
              </div>
            </div>
          </motion.section>

          {/* ── QUICK LINKS ─────────────────────────────────── */}
          <motion.section
            id="quick-links"
            className="visit__section visit__section--quick"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="visit__section-title">Explore NBCFC</h2>
            <div className="visit__quick-links">
              {QUICK_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="visit__quick-link">{label}</a>
              ))}
            </div>
          </motion.section>

        </div>
      </div>
    </div>
  );
}

export default Visit;
