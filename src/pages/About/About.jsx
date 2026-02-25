// Programmer by Thapza
'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer } from '../../components/Animations/Animations';
import './About.css';

/* ── local animation variants (transition correctly nested inside animate) ── */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};
const fadeLeft = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};
const fadeRight = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const SECTION_IDS = ['vision-mission', 'culture-pillars', 'leadership', 'visit-us', 'our-story', 'join-us'];

const navItems = [
  { id: 'vision-mission',  label: 'Vision & Mission' },
  { id: 'culture-pillars', label: 'Culture Pillars' },
  { id: 'leadership',      label: 'Leadership' },
  { id: 'visit-us',        label: 'Visit Us' },
  { id: 'our-story',       label: 'Our Story' },
  { id: 'join-us',         label: 'Join Us' },
];

const culturePillars = [
  { title: 'Love God',              verse: 'Deut 6:5',        description: 'We serve out of love, not duty. When you know God loves you unconditionally, you\'ll serve Him out of love — not obligation.' },
  { title: 'Love People',           verse: '1 Peter 4:8',     description: 'All people are loved by Jesus. We make no apologies for being focused on reaching those who are far from God.' },
  { title: 'Pursue Excellence',     verse: 'Daniel 6:3',      description: 'We always do the best with what we have — on time, engaged, and prepared. If we do it, we do it with excellence.' },
  { title: 'Choose Joy',            verse: 'Phil 4:4',        description: 'Joy is a choice. We refuse to be governed by situations, storms, and feelings. The best is yet to come.' },
  { title: 'Strive for Innovation', verse: 'Romans 12:2',     description: 'We approach challenges with creative, faith-filled solutions. Just because something is working doesn\'t mean it can\'t be better.' },
  { title: 'Empower Others',        verse: 'Exodus 18:17–18', description: 'Leadership isn\'t about doing everything — it\'s about developing others. We don\'t just do; we lead.' },
];

const leadership = [
  {
    id: 'senior-pastor',
    name: 'Dr Nicky van der Westhuizen',
    role: 'Senior Pastor / Apostle',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1751183610/1E6A0774_czd4eo.jpg',
  },
  {
    id: 'associate-pastor',
    name: 'Ps Lillian van der Westhuizen',
    role: 'Associate Pastor',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1750017751/upload/v1747812786/selected_ldhvsk.jpg',
  },
  {
    id: 'ceo',
    name: 'Nicky van der Westhuizen',
    role: 'Chief Executive Officer',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1751108353/1E6A1823_e56asl.jpg',
  },
];

const stats = [
  { number: '3',    label: 'Sunday Services' },
  { number: '3',    label: 'Growth Track Steps' },
  { number: '195K+',label: 'Monthly Worship Listeners' },
];

export default function About() {
  const [activeId, setActiveId]       = useState(SECTION_IDS[0]);
  const [pastHero, setPastHero]       = useState(false);

  /* Show timeline nav after hero scrolls out */
  useEffect(() => {
    const check = () => {
      const hero = document.querySelector('.about__hero');
      if (!hero) return;
      setPastHero(hero.getBoundingClientRect().bottom < 0);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  /* Scroll-spy */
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

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="about">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="about__hero">
        <div className="about__hero-background">
          <motion.img
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp"
            alt="NBCFC Community"
            className="about__hero-image"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.35 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
          />
          <div className="about__hero-overlay" />
        </div>

        <motion.div
          className="about__hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
        >
          <span className="about__hero-eyebrow">Who We Are</span>
          <h1 className="about__title">
            New Beginnings<br />
            <span className="about__title-accent">Christian Family Church</span>
          </h1>
          <p className="about__subtitle">
            Helping people Encounter God, Live in Freedom,<br className="about__subtitle-br" />
            Discover Purpose &amp; Make a Difference.
          </p>
          <div className="about__hero-cta">
            <a href="/visit" className="about__hero-btn about__hero-btn--primary">Plan Your Visit</a>
            <a href="/next-steps" className="about__hero-btn about__hero-btn--secondary">Growth Track</a>
          </div>
        </motion.div>
      </section>

      {/* ── TIMELINE NAV ─────────────────────────────────────── */}
      <nav
        className={`about-timeline-nav ${pastHero ? 'about-timeline-nav--visible' : ''}`}
        aria-label="About page sections"
      >
        <h2 className="about-timeline-nav__title">About</h2>
        <div className="about-timeline-nav__line" aria-hidden="true" />
        <ul className="about-timeline-nav__list">
          {navItems.map((item) => (
            <li key={item.id} className="about-timeline-nav__item">
              <button
                type="button"
                className={`about-timeline-nav__link ${activeId === item.id ? 'about-timeline-nav__link--active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                <span className="about-timeline-nav__dot" aria-hidden="true" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── MAIN CONTENT ─────────────────────────────────────── */}
      <div className="about__main">
        <div className="about__container">

          {/* VISION & MISSION */}
          <motion.section
            id="vision-mission"
            className="about__section about__mission"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="about__section-title">Our Vision &amp; Mission</h2>
            <p className="about__section-intro">
              We exist to help people encounter God, live in freedom, discover purpose, and make a difference.
            </p>

            <div className="about__mission-content">
              {/* Vision / Mission blocks */}
              <motion.div className="about__mission-text" variants={fadeLeft} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.2 }}>
                <div className="about__mission-block about__mission-block--vision">
                  <h3 className="about__mission-label">Our Vision</h3>
                  <p className="about__mission-description">
                    Encounter God · Live in Freedom · Discover Purpose · Make a Difference.
                  </p>
                </div>
                <div className="about__mission-block about__mission-block--mission">
                  <h3 className="about__mission-label">Our Mission</h3>
                  <p className="about__mission-description about__mission-description--italic">
                    To activate this generation in the supernatural power of God.
                  </p>
                </div>
              </motion.div>

              {/* Image */}
              <motion.div className="about__mission-image" variants={fadeRight} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.2 }}>
                <img
                  src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp"
                  alt="NBCFC Community gathered in worship"
                  loading="lazy"
                />
              </motion.div>

              {/* Body copy */}
              <motion.div className="about__mission-body about__mission-body--left" variants={fadeUp} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.2 }}>
                <p className="about__mission-description">
                  We believe that God wants every person who encounters Him to live in the freedom that Jesus paid for on the cross,
                  discover their unique God-given purpose, and make a difference in society. God did not save us only to get us into heaven —
                  He saved us so we can bring heaven down to earth.
                </p>
              </motion.div>

              <motion.div className="about__mission-body about__mission-body--right" variants={fadeUp} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.2 }}>
                <p className="about__mission-description">
                  Our purpose is strongly driven by the Great Commission in Matthew 28:16–20 — to go and make disciples of all nations.
                  Through our Growth Track, small groups, and various ministries, we help individuals discover their faith, activate their
                  gifts, and find their place in God's story.
                </p>
              </motion.div>
            </div>
          </motion.section>

          {/* CULTURE PILLARS */}
          <motion.section
            id="culture-pillars"
            className="about__section about__values"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 className="about__section-title">Our Culture Pillars</h2>
            <p className="about__section-intro">
              At NBCFC, our Dream Team is not governed by feelings, upbringing, or society's standards.
              These six pillars define our behaviour and identity as a team.
            </p>
            <div className="about__values-grid">
              {culturePillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  className="about__value-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <span className="about__value-number">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="about__value-title">{pillar.title}</h3>
                  <p className="about__value-description">{pillar.description}</p>
                  <p className="about__value-verse">{pillar.verse}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* LEADERSHIP */}
          <motion.section
            id="leadership"
            className="about__section about__leadership"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 className="about__section-title">Our Leadership Team</h2>
            <p className="about__section-intro">
              Led by Apostle Nicky and Ps Lillian van der Westhuizen, our leadership team is committed to
              activating this generation in the supernatural power of God.
            </p>
            <div className="about__leadership-grid">
              {leadership.map((leader, i) => (
                <motion.div
                  key={leader.id}
                  className="about__leader-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <div className="about__leader-image">
                    <img src={leader.image} alt={leader.name} loading="lazy" />
                  </div>
                  <div className="about__leader-info">
                    <h3 className="about__leader-name">{leader.name}</h3>
                    <p className="about__leader-role">{leader.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* VISIT US */}
          <motion.section
            id="visit-us"
            className="about__section about__location"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 className="about__section-title">Visit Us</h2>
            <p className="about__section-intro">
              We'd love to welcome you in person. Join us any Sunday — no dress code, no pressure.
            </p>

            <div className="about__visit-grid">
              {/* Service times */}
              <div className="about__visit-card">
                <h3 className="about__location-title">Service Times</h3>
                <div className="about__service-times">
                  {[
                    { time: '8:30 AM',  note: 'In-Person' },
                    { time: '10:30 AM', note: 'In-Person & Online (YouTube · Facebook)' },
                    { time: '5:00 PM',  note: 'In-Person & Online (YouTube · Facebook)' },
                  ].map(({ time, note }) => (
                    <div key={time} className="about__service-time">
                      <strong>{time}</strong>
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="about__visit-card">
                <h3 className="about__location-title">Location</h3>
                <p className="about__address">
                  5 Huckleberry Road, Freeway Park<br />
                  Boksburg, South Africa 1459
                </p>
                <h3 className="about__location-title">Contact</h3>
                <p className="about__contact">
                  <strong>Email:</strong> admin@nbcfc.org.za<br />
                  <strong>Phone:</strong> 082 488 8582
                </p>
                <a
                  href="https://maps.google.com/?q=5+Huckleberry+Road+Freeway+Park+Boksburg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about__map-btn"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </motion.section>

          {/* OUR STORY */}
          <motion.section
            id="our-story"
            className="about__section about__history"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 className="about__section-title">Our Story</h2>
            <div className="about__history-content">
              <motion.div className="about__history-text" variants={fadeLeft} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.15 }}>
                <p>
                  New Beginnings Christian Family Church (NBCFC) is a vibrant congregation located in Boksburg,
                  South Africa. We are a church family committed to helping people encounter God, live in freedom,
                  discover their purpose, and make a difference in their communities and beyond.
                </p>
                <p>
                  Our journey has been marked by God's faithfulness and the dedication of our members to serve
                  our community. We offer multiple Sunday services — with online services available via YouTube
                  and Facebook Live — reaching people across South Africa and around the world.
                </p>
                <p>
                  Through our Growth Track, small groups, NBCFC Kids, 418 Youth ministry, and various outreach
                  initiatives, we continue to make a lasting impact in Boksburg and far beyond. Located at
                  5 Huckleberry Road, Freeway Park, Boksburg — we welcome everyone to join us for an EPIC
                  encounter with God every Sunday.
                </p>
              </motion.div>

              <motion.div className="about__history-stats" variants={fadeRight} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.15 }}>
                {stats.map(({ number, label }, i) => (
                  <motion.div
                    key={label}
                    className="about__stat"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: i * 0.1 }}
                  >
                    <h3>{number}</h3>
                    <p>{label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.section>

          {/* JOIN US / CTA */}
          <motion.section
            id="join-us"
            className="about__section about__cta"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="about__cta-title">Join Our Dream Team</h2>
            <p className="about__cta-description">
              We'd love to have you be part of our family. Join us for one of our Sunday services
              at 8:30 AM, 10:30 AM, or 5:00 PM — or connect online via YouTube and Facebook Live.
              Start your journey with our Growth Track or connect with a small group.
            </p>
            <div className="about__cta-buttons">
              <motion.a
                href="/visit"
                className="about__cta-button about__cta-button--primary"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Visit This Sunday
              </motion.a>
              <motion.a
                href="/next-steps"
                className="about__cta-button about__cta-button--secondary"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Growth Track
              </motion.a>
            </div>
          </motion.section>

        </div>
      </div>
    </div>
  );
}
