'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAnalytics } from '../../hooks/useAnalytics';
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
    description: "Build brotherhood and grow in faith together with other men seeking God's purpose for their lives.",
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1753790172/2_gcnmaj.jpg',
  },
  {
    title: "Women's Groups",
    description: 'Connect with other women in a supportive environment of grace, growth, and authentic friendship.',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1753790177/1_sm8f8q.jpg',
  },
  {
    title: 'Student Groups',
    description: 'Find your place in a community of young people passionate about faith, friendship, and making a difference.',
    image: 'https://res.cloudinary.com/drto6ifro/image/upload/v1729067739/920639970088736_hnidxm.jpg',
  },
  {
    title: 'Marriage & Family',
    description: 'Strengthen your relationships and build a Christ-centered home together with other couples and families.',
    image: 'https://res.cloudinary.com/drto6ifro/image/upload/c_pad,b_gen_fill,ar_4:3/v1745310715/marriage_c01ivl.webp',
  },
  {
    title: 'Outreach',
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

const FAQ_ITEMS = [
  {
    question: 'What are Small Groups?',
    answer:
      'Small Groups are gatherings of people who meet regularly to grow spiritually, build relationships, and live in freedom.',
  },
  {
    question: 'How do I join a Small Group?',
    answer:
      'You can join a Small Group by visiting our registration page, selecting a group that fits your interests and schedule, and signing up.',
  },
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

const SECTION_IDS = [
  'about-groups',
  'why-join',
  'how-it-works',
  'leaders-training',
  'find-your-group',
  'stories-of-life-change',
  'faq',
  'get-started',
];

const SECTION_NAV_ITEMS = [
  { id: 'about-groups', label: 'Community' },
  { id: 'why-join', label: 'Why Join' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'leaders-training', label: 'Leaders' },
  { id: 'find-your-group', label: 'Find Group' },
  { id: 'stories-of-life-change', label: 'Stories' },
  { id: 'faq', label: 'FAQs' },
  { id: 'get-started', label: 'Get Started' },
];

function Groups() {
  useAnalytics('Groups');
  const [faqOpenIndex, setFaqOpenIndex] = useState(5);
  const [activeSectionId, setActiveSectionId] = useState('about-groups');
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const checkPastHero = () => {
      const hero = document.querySelector('.groups__hero');
      if (!hero) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      setIsPastHero(heroBottom < 0);
    };
    checkPastHero();
    window.addEventListener('scroll', checkPastHero, { passive: true });
    return () => window.removeEventListener('scroll', checkPastHero);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;

        // Prefer the section that has the largest visible area
        const mostVisible = visible.reduce((best, current) =>
          current.intersectionRatio > best.intersectionRatio ? current : best
        );

        setActiveSectionId(mostVisible.target.id);
      },
      {
        rootMargin: '-10% 0px -55% 0px',
        threshold: [0.2, 0.35, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const absoluteY = window.scrollY + rect.top;
    const offset = 96; // keep section title comfortably below the main header

    window.scrollTo({
      top: absoluteY - offset,
      behavior: 'smooth',
    });
  };

  return (
    <div className="groups">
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
            
            <h1 className="groups__hero-title">Small Groups</h1>
            <p className="groups__hero-subtitle">
              Life is better together. Join a group, build real relationships, and grow in faith with others at NBCFC.
            </p>
            <div className="groups__hero-actions">
              <Link href="#find-your-group" className="groups__hero-btn groups__hero-btn--primary">
                Find a Group
              </Link>
              <Link href="#how-it-works" className="groups__hero-btn groups__hero-btn--secondary">
                How It Works
              </Link>
            </div>
            <div className="groups__hero-metrics" aria-hidden>
              {/* hero metrics removed */}
            </div>
          </div>
          <div className="groups__hero-right">
            <div className="groups__hero-media">
              <img
                src={HERO_IMAGE}
                alt="Small groups at NBCFC"
                className="groups__hero-media-img"
                loading="eager"
                decoding="async"
              />
              <span className="groups__hero-media-label">Community Stories</span>
            </div>
            <div className="groups__hero-quote">
              <p>Small groups are where church becomes family.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Timeline-style section nav (desktop) — like Next Steps */}
      <nav
        className={`groups-timeline-nav ${isPastHero ? 'groups-timeline-nav--visible' : ''}`}
        aria-label="Page sections"
      >
        <div className="groups-timeline-nav__track" aria-hidden="true" />
        <ul className="groups-timeline-nav__list">
          {SECTION_NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <li
                key={item.id}
                className={`groups-timeline-nav__item${isActive ? ' groups-timeline-nav__item--active' : ''}`}
              >
                <button
                  type="button"
                  className={`groups-timeline-nav__link${isActive ? ' groups-timeline-nav__link--active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className="groups-timeline-nav__dot" aria-hidden="true" />
                  <span className="groups-timeline-nav__label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="groups__main">
        {/* Status / announcement banner — second section after hero */}
        <motion.section
          className="groups__announcement"
          aria-live="polite"
          aria-label="Registration status"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="groups__announcement-inner">
            {/* announcement pill removed */}
          </div>
        </motion.section>

        {/* Intro */}
        <motion.section
          id="about-groups"
          className="groups__section groups__intro"
          aria-labelledby="groups-intro-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container groups__intro-grid">
            <div className="groups__intro-main">
              <h2 id="groups-intro-title" className="groups__section-title">
                Community at NBCFC
              </h2>
              <p className="groups__section-intro">
                Small groups are the heartbeat of connection at NBCFC. Whether you’re new or have been around for years,
                there’s a place for you to belong, grow, and serve alongside others who care about you.
              </p>
            </div>
            <aside className="groups__intro-card" aria-label="Quarter opening">
              <span className="groups__intro-card-label">Quarter 2</span>
              {/* <p className="groups__intro-card-text">
                Registration opens April 13. Join a group that fits your season and schedule.
              </p> */}
              <Link href="#find-your-group" className="groups__intro-card-link">
                Explore group types
              </Link>
            </aside>
          </div>
        </motion.section>

        {/* Benefits */}
        <motion.section
          id="why-join"
          className="groups__section groups__benefits"
          aria-labelledby="groups-benefits-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="groups__container">
            <h2 id="groups-benefits-title" className="groups__section-title">
              Why Join a Group?
            </h2>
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

        {/* How It Works — three steps */}
        <motion.section
          id="how-it-works"
          className="groups__section groups__how-it-works"
          aria-labelledby="groups-how-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="groups__container">
            <h2 id="groups-how-title" className="groups__section-title">
              How It Works
            </h2>
            <ul className="groups__how-grid">
              {HOW_IT_WORKS.map((item, i) => (
                <motion.li
                  key={item.step}
                  className="groups__how-card"
                  variants={fadeUp}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="groups__how-icon-wrap" aria-hidden>
                    {item.icon}
                  </div>
                  <h3 className="groups__how-title">{item.step}. {item.title}</h3>
                  <p className="groups__how-desc">{item.description}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Small Group Leaders Training */}
        <motion.section
          id="leaders-training"
          className="groups__section groups__leaders-training"
          aria-labelledby="groups-leaders-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container">
            <div className="groups__leaders-heading">
              <h2 id="groups-leaders-title" className="groups__section-title groups__leaders-title">
                Small Group Leaders Training
              </h2>
              <p className="groups__section-intro groups__leaders-intro">
                Get equipped to lead with confidence. Learn our values, tools, and best practices for building healthy, growing groups.
              </p>
            </div>

            <div className="groups__leaders-grid" role="list">
              {LEADER_TRAINING_CARDS.map((card) => (
                <article key={card.title} className="groups__leaders-card" role="listitem">
                  <div className="groups__leaders-icon">
                    {card.icon}
                  </div>
                  <h3 className="groups__leaders-card-title">{card.title}</h3>
                  <p className="groups__leaders-card-body">{card.description}</p>
                </article>
              ))}
            </div>

            <div className="groups__leaders-cta">
              <a
                href="https://nbcfc.churchcenter.com/registrations/events/3475371"
                className="groups__leaders-cta-btn"
                target="_blank"
                rel="noreferrer"
              >
                Small Group Leaders Training
              </a>
            </div>
          </div>
        </motion.section>

        {/* Find Your Group - card grid */}
        <motion.section
          id="find-your-group"
          className="groups__section groups__find"
          aria-labelledby="groups-find-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container">
            <div className="groups__find-heading">
              <h2 id="groups-find-title" className="groups__section-title groups__find-title">
                Find Your Group
              </h2>
              <p className="groups__section-intro groups__find-intro">
                Choose from a variety of groups designed to meet your unique needs and interests.
              </p>
              <div className="groups__find-cta-wrap">
                <a
                  href="https://nbcfc.churchcenter.com/groups/unique?enrollment=open_signup%2Crequest_to_join&filter=enrollment"
                  className="groups__find-cta-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  Sign Up for Groups
                </a>
              </div>
            </div>

            <div className="groups__find-grid">
              {GROUP_TYPES.map((group) => (
                <article key={group.title} className="groups__find-card">
                  <div className="groups__find-image-wrap">
                    <img src={group.image} alt={group.title} className="groups__find-image" loading="lazy" decoding="async" />
                  </div>
                  <div className="groups__find-card-body">
                    <h3 className="groups__find-card-title">{group.title}</h3>
                    <p className="groups__find-card-text">{group.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Stories of Life Change */}
        <motion.section
          id="stories-of-life-change"
          className="groups__section groups__stories"
          aria-labelledby="groups-stories-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="groups__container">
            <h2 id="groups-stories-title" className="groups__stories-title">
              Stories of Life Change
            </h2>
            <div className="groups__stories-grid">
              {STORIES_OF_LIFE_CHANGE.map((story, i) => (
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
          aria-labelledby="groups-faq-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="groups__container">
            <h2 id="groups-faq-title" className="groups__faq-title">
              Frequently Asked Questions
            </h2>
            <p className="groups__faq-subtitle">
              Everything you need to know about joining our small groups.
            </p>
            <div className="groups__faq-list" role="list">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = faqOpenIndex === index;
                return (
                  <article
                    key={item.question}
                    className={`groups__faq-item ${isOpen ? 'groups__faq-item--open' : ''}`}
                    role="listitem"
                  >
                    <button
                      type="button"
                      className="groups__faq-trigger"
                      onClick={() => setFaqOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={`groups-faq-answer-${index}`}
                      id={`groups-faq-question-${index}`}
                    >
                      <span className="groups__faq-question">{item.question}</span>
                      <span className="groups__faq-icon" aria-hidden>
                        {isOpen ? (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                          </svg>
                        )}
                      </span>
                    </button>
                    <div
                      id={`groups-faq-answer-${index}`}
                      className="groups__faq-answer-wrap"
                      role="region"
                      aria-labelledby={`groups-faq-question-${index}`}
                      hidden={!isOpen}
                    >
                      <p className="groups__faq-answer">{item.answer}</p>
                    </div>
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
          aria-labelledby="groups-cta-title"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="groups__container">
            <h2 id="groups-cta-title" className="groups__section-title">
              Ready to Find Your Group?
            </h2>
            <p className="groups__section-intro">
              Get in touch and we’ll help you find a group that fits—whether by area, life stage, or interest.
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
