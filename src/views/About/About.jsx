// Programmer by Thapza
'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer } from '../../components/Animations/Animations';
import { cldHeroSrc, cldSrcSet } from '../../lib/hero-image';
import './About.css';

/* The hero shipped as a raw Cloudinary URL, which returns the upload at full
   size — 3667 KB, and the single cause of this route's 22.7s simulated LCP.
   The same asset at w_1920 is 258 KB and at w_1024 91 KB. */
const ABOUT_HERO_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp';
const ABOUT_HERO_SRC = cldHeroSrc(ABOUT_HERO_IMAGE);
const ABOUT_HERO_SRC_SET = cldSrcSet(ABOUT_HERO_IMAGE);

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

const SECTION_IDS = ['vision-mission', 'values', 'visit-us', 'our-story'];

const navItems = [
  { id: 'vision-mission', label: 'Our Mission' },
  { id: 'values',         label: 'Our Values' },
  { id: 'visit-us',       label: 'Visit Us' },
  { id: 'our-story',      label: 'Our Story' },
];

const values = [
  {
    title: 'Jesus is our message',
    description:
      'Everything we do points people to Jesus. We preach Christ, build our lives on His Word, and trust the Holy Spirit to change hearts.',
  },
  {
    title: 'His presence is our pursuit',
    description:
      'We are unapologetic about the move of the Holy Spirit in the church. We believe in pursuing the presence of God in every service at NBCFC!',
  },
  {
    title: 'People are our priority',
    description:
      'Every person matters to God, so every person matters to us. We go out of our way to welcome, care for, and walk with people.',
  },
  {
    title: 'Generosity is our heart',
    description:
      'We live open-handed with our time, talents, and treasure. We believe we are blessed to be a blessing to our city and world.',
  },
  {
    title: 'Serving is our privilege',
    description:
      'We do not have to serve, we get to. We gladly use our gifts to build the church and reach people for Jesus.',
  },
];

const OUR_STORY_VIDEO_ID = 'p4cr27BZbMg';

const VISION_PILLARS = [
  {
    id: 'encounter',
    label: 'Encounter God',
    subtitle: 'Weekend Services',
    desc: 'Join us on Sundays for worship, teaching, and an atmosphere where people can meet God and take their next step in faith.',
    color: 'var(--nbcfc-primary-text, #6fb0b0)',
  },
  {
    id: 'freedom',
    label: 'Live in Freedom',
    subtitle: 'Small Groups',
    desc: 'Real life change happens in meaningful relationships. Find community, healing, and discipleship—because life is better together.',
    color: 'var(--nbcfc-secondary-text, #7fbf9d)',
  },
  {
    id: 'purpose',
    label: 'Discover Purpose',
    subtitle: 'Growth Track',
    desc: 'Discover your God-given gifts, grow in your calling, and find your place to serve in the church and community.',
    color: 'var(--nbcfc-primary-text, #6fb0b0)',
  },
  {
    id: 'difference',
    label: 'Make a Difference',
    subtitle: 'The Dream Team',
    desc: 'Use your gifts to serve others, create welcoming spaces, and help people experience the love of Christ through practical care.',
    color: 'var(--nbcfc-secondary-text, #7fbf9d)',
  },
];

const ABOUT_FAQS = [
  {
    q: 'What time are your services?',
    a: 'We gather every Sunday at 8:30 AM, 10:30 AM and 5:00 PM at our Freeway Park campus. You can also join online at 10:30 AM and 5:00 PM on YouTube and Facebook.',
  },
  {
    q: 'Is there a dress code?',
    a: 'No. Come as you are — jeans, sneakers, smart, or traditional. We care about you being here, not what you wear.',
  },
  {
    q: 'Is there church for my kids?',
    a: 'Yes. NBCFC Kids runs during every Sunday service for babies through primary school. It is safe, fun, and Bible-centered, with a secure check-in and check-out.',
  },
  {
    q: 'What about parking?',
    a: 'We have free on-site parking at 5 Huckleberry Road, Freeway Park. Our friendly parking Dream Team will guide you in and help you find the main entrance.',
  },
  {
    q: 'Can I watch online before visiting?',
    a: 'Absolutely. You can watch live or on-demand services on our YouTube channel @NBCFConline or via our Streaming page.',
  },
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
            src={ABOUT_HERO_SRC}
            srcSet={ABOUT_HERO_SRC_SET}
            sizes="100vw"
            fetchPriority="high"
            decoding="async"
            alt=""
            className="about__hero-image"
            aria-hidden="true"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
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
          <div className="about__hero-text">
            <h1 className="about__title">
              New Beginnings<br />
              <span className="about__title-accent">Christian Family Church</span>
            </h1>
            <p className="about__subtitle">
              A life-giving church in the East Rand helping people encounter God, live in freedom, discover their purpose and make a difference.
            </p>
          </div>
          <div className="about__hero-cta">
            <a href="/visit" className="about__hero-btn about__hero-btn--primary">Plan Your Visit</a>
            <a href="/about/pastors" className="about__hero-btn about__hero-btn--secondary">Our Pastors</a>
          </div>
        </motion.div>
      </section>

      {/* ── VISION & MISSION SHOWCASE (relocated from homepage) ─ */}
      <section className="home-series-showcase" aria-labelledby="home-series-title">
        <div className="home-series-showcase__vision">
          <header className="home-series-showcase__masthead">
            <h2 id="home-series-title" className="home-series-showcase__title">
              Our Vision
            </h2>
            <p className="home-series-showcase__lede">
              A life-giving church in the East Rand helping people encounter God, live in freedom,
              discover their purpose and make a difference.
            </p>
          </header>

          <div className="home-series-showcase__pillars" role="list" aria-label="NBCFC vision pillars">
            {VISION_PILLARS.map((pillar) => {
              return (
                <div
                  key={pillar.id}
                  className="home-series-showcase__pillar"
                  role="listitem"
                  style={{ '--accent-color': pillar.color }}
                >
                  <div className="home-series-showcase__pillar-content">
                    <span className="home-series-showcase__pillar-subtitle">{pillar.subtitle}</span>
                    <h3 className="home-series-showcase__pillar-label">{pillar.label}</h3>
                    <p className="home-series-showcase__pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── TIMELINE NAV ─────────────────────────────────────── */}
      <nav
        className={`about-timeline-nav ${pastHero ? 'about-timeline-nav--visible' : ''}`}
        aria-label="About page sections"
      >
        <div className="about-timeline-nav__track" aria-hidden="true" />
        <ul className="about-timeline-nav__list">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="about-timeline-nav__item">
                <button
                  type="button"
                  className={`about-timeline-nav__link${isActive ? ' about-timeline-nav__link--active' : ''}`}
                  onClick={() => scrollTo(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className="about-timeline-nav__dot" aria-hidden="true" />
                  <span className="about-timeline-nav__label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── MAIN CONTENT ─────────────────────────────────────── */}
      <div className="about__main">
        <div className="about__container">

          {/* VISION & MISSION */}
          <motion.section
            id="vision-mission"
            className="about__section about__vision"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.figure
              className="about__vision-figure"
              variants={fadeRight}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
            >
              <img
                src="/about-mission.jpg"
                alt="NBCFC Community gathered in worship"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
              />
            </motion.figure>

            <div className="about__vision-body">
              <motion.p
                className="about__vision-para"
                variants={fadeUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.3 }}
              >
                We believe that God wants every person who encounters Him to live in the freedom that Jesus paid for
                on the cross, discover their unique God-given purpose, and make a difference in society. God did not
                save us only to get us into heaven — He saved us so we can bring heaven down to earth.
              </motion.p>

              <motion.p
                className="about__vision-para"
                variants={fadeUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.3 }}
              >
                Our purpose is strongly driven by the Great Commission in{' '}
                <cite className="about__vision-cite">Matthew 28:16–20</cite> — to go and make disciples of all
                nations. Through our Growth Track, small groups, and various ministries, we help individuals discover
                their faith, activate their gifts, and find their place in God&apos;s story.
              </motion.p>
            </div>
          </motion.section>

          {/* VALUES */}
          <motion.section
            id="values"
            className="about__section about__values"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 className="about__section-title">Our Values</h2>
            <p className="about__section-intro">
              These values shape who we are as a church family and how we live out the vision God has given us.
            </p>
            <div className="about__values-grid">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  className="about__value-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <span className="about__marker" aria-hidden="true" />
                  <h3 className="about__value-title">{value.title}</h3>
                  <p className="about__value-description">{value.description}</p>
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
              We’d love to welcome you in person. Join us any Sunday — no dress code, no pressure.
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
                <div className="about__contact">
                  <p>
                    <strong>Email:</strong> admin@nbcfc.org.za
                  </p>
                  <p className="about__contact-note">
                    <strong>WhatsApp:</strong>{' '}
                    <a
                      href="https://wa.me/27824888582?text=Hi%20NBCFC%2C%20I%27d%20love%20to%20plan%20a%20visit."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="about__whatsapp-btn"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </p>
                </div>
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
            <div className="about__history-content about__history-content--video">
              <motion.div
                className="about__history-text"
                variants={fadeLeft}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.15 }}
              >
                <span className="about__section-eyebrow about__story-eyebrow">
                  Learn About Us
                </span>
                <p className="about__story-lead">
                  Our story is all about Jesus changing lives, families, and generations. Watch this short film to
                  see who we are and how NBCFC began.
                </p>
                <div className="about__story-video-wrapper">
                  <div className="about__story-video">
                    <iframe
                    src={`https://www.youtube.com/embed/${OUR_STORY_VIDEO_ID}?rel=0&modestbranding=1&color=white`}
                      title="NBCFC - Our Story"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <p className="about__story-caption">
                    From a local church in Boksburg to a family impacting nations — this is the heart of NBCFC.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* FAQ */}
          <motion.section
            className="about__section about__faq"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="about__section-title">Before You Visit – FAQs</h2>
            <p className="about__section-intro">
              A few common questions people ask before joining us on a Sunday.
            </p>
            <div className="about__faq-list">
              {ABOUT_FAQS.map((item) => (
                <div key={item.q} className="about__faq-item">
                  <h3 className="about__faq-question">
                    <span className="about__marker" aria-hidden="true" />
                    <span>{item.q}</span>
                  </h3>
                  <p className="about__faq-answer">{item.a}</p>
                </div>
              ))}
            </div>
          </motion.section>

        </div>
      </div>
    </div>
  );
}
