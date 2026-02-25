// Programmer by Thapza
'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Visit.css';

/* ── Local animation variants ───────────────────────────────────── */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

/* ── Constants ──────────────────────────────────────────────────── */
const SECTION_IDS = [
  'first-time',
  'in-person',
  'kids',
  'online',
  'service-times',
  'faq',
  'contact',
  'quick-links',
];

const navItems = [
  { id: 'first-time',    label: 'First Time?'    },
  { id: 'in-person',     label: 'In-Person'      },
  { id: 'kids',          label: 'Kids'           },
  { id: 'online',        label: 'Online'         },
  { id: 'service-times', label: 'Service Times'  },
  { id: 'faq',           label: 'FAQ'            },
  { id: 'contact',       label: 'Contact'        },
  { id: 'quick-links',   label: 'Quick Links'    },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=5+Huckleberry+Road+Freeway+Park+Boksburg+South+Africa';

const MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.8!2d28.2479!3d-26.2148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s5+Huckleberry+Road%2C+Freeway+Park%2C+Boksburg!5e0!3m2!1sen!2sza!4v1234567890';

const HERO_IMAGE =
  'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/87dac779-a109-4786-b75c-7a60f63b2985/574288908_1212375517581845_6040934727982000038_n.jpg?content-type=image%2Fjpeg';

const WHAT_TO_EXPECT = [
  {
    title: 'Come as You Are',
    body: 'No dress code. Come in jeans, a dress, or whatever makes you comfortable. We care about you — not what you wear.',
  },
  {
    title: 'About 90 Minutes',
    body: 'Our services run roughly 90 minutes — contemporary worship, a practical message from the Bible, and time to connect.',
  },
  {
    title: 'Free Parking',
    body: 'We have free on-site parking available. Our Dream Team parking attendants will guide you in — we start winning you over from the parking lot!',
  },
  {
    title: 'A Warm Welcome',
    body: 'Our Welcome Team will greet you at the door. Feel free to ask them anything — they\'re there specifically for you.',
  },
  {
    title: 'Expect Worship',
    body: 'Contemporary, energetic worship music followed by a relevant, Bible-based message. It\'s engaging, uplifting, and practical.',
  },
  {
    title: 'Stay After',
    body: 'Stick around after the service. Grab a coffee, meet people, and explore what NBCFC has to offer — Growth Track, small groups, and more.',
  },
];

const SERVICE_TIMES = [
  { label: 'Sunday — 8:30 AM',  note: 'In-Person only'                                  },
  { label: 'Sunday — 10:30 AM', note: 'In-Person & Online (YouTube · Facebook Live)'    },
  { label: 'Sunday — 5:00 PM',  note: 'In-Person & Online (YouTube · Facebook Live)'    },
  { label: 'Friday — 7:00 PM',  note: '418 Youth Night'                                 },
  { label: 'Mon–Thu Office',    note: '8:00 AM – 4:00 PM'                               },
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
    a: 'Services are roughly 90 minutes — contemporary worship followed by a Bible-based message. We try to be respectful of your time.',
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

const TESTIMONIALS = [
  {
    name: 'Thandi M.',
    text: 'I was so nervous my first Sunday. Within five minutes I felt completely at home. The people here genuinely care about you.',
  },
  {
    name: 'Marco V.',
    text: 'NBCFC doesn\'t feel like church. It feels like family. The worship is incredible and the messages are so relevant to real life.',
  },
  {
    name: 'Priya S.',
    text: 'I came in skeptical and left with hope. The message spoke directly to what I was going through. I\'ve been coming every Sunday since.',
  },
];

const QUICK_LINKS = [
  { label: 'About NBCFC',   href: '/about'       },
  { label: 'Give Online',   href: '/giving'      },
  { label: 'Events',        href: '/events'      },
  { label: 'Watch Live',    href: '/streaming'   },
  { label: 'Growth Track',  href: '/next-steps'  },
  { label: 'Small Groups',  href: '/groups'      },
];

/* ── Component ──────────────────────────────────────────────────── */
function Visit() {
  const [activeId, setActiveId] = useState(SECTION_IDS[0]);
  const [pastHero, setPastHero] = useState(false);
  const [openFaq, setOpenFaq]   = useState(null);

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
            <span className="visit__hero-eyebrow">Boksburg, South Africa</span>
            <h1 className="visit__hero-title">Plan Your Visit</h1>
            <p className="visit__hero-subtitle">
              We meet every Sunday at 8:30 AM, 10:30 AM &amp; 5:00 PM.<br className="visit__hero-br" />
              Join us in person or watch online from anywhere in the world.
            </p>
            <div className="visit__hero-actions">
              <button
                type="button"
                className="visit__cta visit__cta--primary"
                onClick={() => scrollTo('first-time')}
              >
                I'm New Here
              </button>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="visit__cta visit__cta--secondary"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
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

            {/* Testimonials strip */}
            <div className="visit__testimonials">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="visit__testimonial">
                  <p className="visit__testimonial-text">"{t.text}"</p>
                  <span className="visit__testimonial-name">— {t.name}</span>
                </div>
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

          {/* ── KIDS ────────────────────────────────────────── */}
          <motion.section
            id="kids"
            className="visit__section"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="visit__section-title">NBCFC Kids</h2>
            <p className="visit__section-intro">
              Your kids are VIPs at NBCFC. We have a dedicated, safe, and fun kids' programme running
              during every Sunday service — so you can fully engage in worship while they're taken care of.
            </p>
            <div className="visit__kids-grid">
              <div className="visit__kids-card">
                <h3>Babies &amp; Toddlers</h3>
                <p>A safe, caring nursery environment for babies and toddlers during service. Staffed by trained, vetted volunteers.</p>
              </div>
              <div className="visit__kids-card">
                <h3>Pre-School (Ages 3–5)</h3>
                <p>Age-appropriate Bible stories, games, and activities that introduce young hearts to God's love in a fun way.</p>
              </div>
              <div className="visit__kids-card">
                <h3>Primary School (Ages 6–12)</h3>
                <p>Energetic, engaging sessions with worship, teaching, and activities designed to connect kids to faith in a real way.</p>
              </div>
              <div className="visit__kids-card visit__kids-card--highlight">
                <h3>How it Works</h3>
                <p>Drop your kids off at the NBCFC Kids check-in point before the service starts. Pick them up straight after. It's safe, simple, and they'll love it.</p>
              </div>
            </div>
          </motion.section>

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
              Can't make it in person? Catch our 10:30 AM and 5:00 PM Sunday services live — or watch
              recordings anytime on YouTube and Facebook.
            </p>

            {/* Embedded YouTube player */}
            <div className="visit__youtube-embed">
              <iframe
                src="https://www.youtube.com/embed/live_stream?channel=UCxxxxxxxxxxxxxxxxxxxxxxxx&autoplay=0"
                title="NBCFC Live Stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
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
                <span className="visit__platform-icon" aria-hidden="true">▶</span>
                Watch on YouTube
              </a>
              <a
                href="https://www.facebook.com/NBCFConline"
                target="_blank"
                rel="noopener noreferrer"
                className="visit__platform-btn visit__platform-btn--facebook"
              >
                <span className="visit__platform-icon" aria-hidden="true">f</span>
                Watch on Facebook
              </a>
              <a href="/streaming" className="visit__platform-btn visit__platform-btn--stream">
                <span className="visit__platform-icon" aria-hidden="true">◉</span>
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
                  >
                    <span>{faq.q}</span>
                    <span className="visit__faq-icon" aria-hidden="true">
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        className="visit__faq-answer"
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
                <a href="https://wa.me/27824888582" target="_blank" rel="noopener noreferrer" className="visit__contact-link">
                  +27 82 488 8582
                </a>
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
