'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeInLeft, fadeInRight } from '../../components/Animations/Animations';
import './SBI.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const SBI_SECTION_IDS = [
  'about',
  'gallery',
  'programs',
  'promo',
  'admissions',
  'scholarship',
  'sponsor',
  'faq',
  'contact',
];

const sbiNavItems = [
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'programs', label: 'Programs' },
  { id: 'promo', label: 'Promo' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'scholarship', label: 'Scholarship' },
  { id: 'sponsor', label: 'Sponsor' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

const APPLY_URL = 'https://www.nbcfc.co.za/sbi-form';
const SCHOLARSHIP_FORM = 'https://form.jotform.com/251961583403054';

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

function GallerySlider({ images }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const sliderRef = useRef(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 2 >= images.length ? 0 : prev + 2));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 2 < 0 ? Math.max(0, images.length - 2) : prev - 2));
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const visibleImages = images.slice(currentSlide, currentSlide + 2);
  if (visibleImages.length === 1 && images.length > 1) {
    visibleImages.push(images[0]);
  }

  return (
    <div className="sbi__gallery-slider">
      <div
        className="sbi__gallery-slider-container"
        ref={sliderRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <motion.div
          className="sbi__gallery-slider-track"
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {visibleImages.map((img, i) => (
            <div key={currentSlide + i} className="sbi__gallery-slide">
              <div className="sbi__gallery-slide-wrapper">
                <Image
                  src={img.src}
                  alt={img.alt}
                  className="sbi__gallery-slide-image"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Dots Indicator */}
      <div className="sbi__gallery-dots">
        {Array.from({ length: Math.ceil(images.length / 2) }).map((_, i) => (
          <button
            key={i}
            className={`sbi__gallery-dot ${currentSlide / 2 === i ? 'sbi__gallery-dot--active' : ''}`}
            onClick={() => setCurrentSlide(i * 2)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function SBI() {
  const [activeSectionId, setActiveSectionId] = useState(SBI_SECTION_IDS[0]);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const checkPastHero = () => {
      const hero = document.querySelector('.sbi__hero');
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
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSectionId(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    SBI_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="sbi">
      {/* Hero */}
      <section className="sbi__hero">
        <div className="sbi__hero-background">
          <Image
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_95,w_3200/v1772880645/626019963_1283277680491628_9014482703064244568_n_h43016.jpg"
            alt=""
            className="sbi__hero-image"
            fill
            priority
            quality={95}
            sizes="(max-width: 480px) 960px, (max-width: 768px) 1536px, (max-width: 1440px) 2880px, 3200px"
          />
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
            <h1 className="sbi__hero-title">Raising a Remnant<br />of Revivalists</h1>
            <p className="sbi__hero-subtitle">
              Supernatural Bible Institute (SBI) is dedicated to equipping men and women with the fire of revival, biblical truth, and practical ministry skills to impact nations for the Kingdom of God.
            </p>
          </motion.div>
          <div className="sbi__hero-buttons">
            <motion.button
              type="button"
              className="sbi__hero-btn sbi__hero-btn--primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Application Closed
            </motion.button>
            <motion.a
              href="#promo"
              className="sbi__hero-btn sbi__hero-btn--secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('promo');
              }}
            >
              Watch Preview
            </motion.a>
          </div>
        </div>
      </section>

      {/* Timeline Nav */}
      <nav className={`sbi-timeline-nav ${isPastHero ? 'sbi-timeline-nav--visible' : ''}`} aria-label="SBI page sections">
        <h2 className="sbi-timeline-nav__title">SBI</h2>
        <div className="sbi-timeline-nav__line" aria-hidden="true" />
        <ul className="sbi-timeline-nav__list">
          {sbiNavItems.map((item) => (
            <li
              key={item.id}
              className={`sbi-timeline-nav__item ${activeSectionId === item.id ? 'sbi-timeline-nav__item--active' : ''}`}
            >
              <button
                type="button"
                className={`sbi-timeline-nav__link ${activeSectionId === item.id ? 'sbi-timeline-nav__link--active' : ''}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sbi__main">
        <motion.div className="sbi__container" initial="initial" animate="animate" variants={staggerContainer}>
          {/* About */}
          <motion.section id="about" className="sbi__section sbi__section--about" variants={fadeInUp}>
            <div className="sbi__about-header">
              <h2 className="sbi__section-title">About SBI</h2>
              <p className="sbi__intro">
                Supernatural Bible Institute is part of New Beginning Christian Family Church, led by Apostle Nicky and Pastor Lillian van der Westhuizen.
              </p>
            </div>

            <div className="sbi__about-content">
              {/* Mission Card */}
              <motion.div className="sbi__about-mission-card" variants={fadeInLeft} whileHover={{ y: -4 }}>
                <div className="sbi__mission-card-accent" aria-hidden="true" />
                <div className="sbi__mission-number">01</div>
                <h3>Our Mission</h3>
                <p className="sbi__mission-lead">
                  To train revivalists for ministry, combining the Word of God and the power of the Holy Spirit to launch students into real-life missions and ministry.
                </p>
                <p className="sbi__mission-detail">
                  SBI incorporates course material from The River University Florida (TACI-accredited) to equip students for ministry with the fire of God, soul-winning, and nation-shaking impact.
                </p>
              </motion.div>

              {/* Training Box */}
              <motion.div className="sbi__training-box" variants={fadeInRight} whileHover={{ y: -4 }}>
                <div className="sbi__training-card-accent" aria-hidden="true" />
                <div className="sbi__training-number">02</div>
                <h3>SBI Training</h3>
                <ul className="sbi__training-features">
                  <li className="sbi__training-feature">
                    <span className="sbi__feature-check" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </span>
                    <div className="sbi__feature-text">
                      <strong>TACI-Accredited</strong>
                      <span>Course material from The River University Florida</span>
                    </div>
                  </li>
                  <li className="sbi__training-feature">
                    <span className="sbi__feature-check" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </span>
                    <div className="sbi__feature-text">
                      <strong>Certificate of Completion</strong>
                      <span>Graduates receive official certification</span>
                    </div>
                  </li>
                  <li className="sbi__training-feature">
                    <span className="sbi__feature-check" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </span>
                    <div className="sbi__feature-text">
                      <strong>Real-Life Ministry</strong>
                      <span>Practical missions and ministry experience</span>
                    </div>
                  </li>
                  <li className="sbi__training-feature">
                    <span className="sbi__feature-check" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </span>
                    <div className="sbi__feature-text">
                      <strong>Revival Fire</strong>
                      <span>Equipped to carry God&apos;s fire to the nations</span>
                    </div>
                  </li>
                </ul>
              </motion.div>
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

          {/* Gallery */}
          <motion.section id="gallery" className="sbi__section sbi__section--gallery" variants={fadeInUp}>
            <div className="sbi__gallery-header">
              <h2 className="sbi__section-title">Life at SBI</h2>
              <p className="sbi__intro">Experience the vibrant community, powerful worship, and hands-on ministry training that defines life at Supernatural Bible Institute.</p>
            </div>

            <GallerySlider images={galleryImages} />

            {/* Call to Action */}
            <div className="sbi__gallery-cta">
              <p>Want to be part of this journey?</p>
              <button type="button" className="sbi__btn sbi__btn--primary">
                Application Closed
              </button>
            </div>
          </motion.section>

          {/* Programs */}
          <motion.section id="programs" className="sbi__section sbi__section--programs" variants={fadeInUp}>
            <div className="sbi__programs-header">
              <h2 className="sbi__section-title">Programs & Curriculum</h2>
              <p className="sbi__intro">
                A comprehensive 2-year program designed to equip revivalists with biblical knowledge, practical ministry skills, and leadership development.
              </p>
            </div>

            <div className="sbi__programs-years">
              <motion.div className="sbi__year-card" variants={fadeInLeft} whileHover={{ y: -4 }}>
                <div className="sbi__year-card-accent" aria-hidden="true" />
                <div className="sbi__year-card-inner">
                  <div className="sbi__year-card-header">
                    <span className="sbi__year-number">01</span>
                    <span className="sbi__year-label">Year 1</span>
                    <h3>Foundation & Formation</h3>
                  </div>
                  <div className="sbi__year-content">
                    {Object.entries(firstYearSubjects).map(([category, subjects]) => (
                      <div key={category} className="sbi__curriculum-category">
                        <h4 className="sbi__curriculum-category-title">{category}</h4>
                        <ul className="sbi__subject-list">
                          {subjects.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div className="sbi__year-card" variants={fadeInRight} whileHover={{ y: -4 }}>
                <div className="sbi__year-card-accent" aria-hidden="true" />
                <div className="sbi__year-card-inner">
                  <div className="sbi__year-card-header">
                    <span className="sbi__year-number">02</span>
                    <span className="sbi__year-label">Year 2</span>
                    <h3>Advanced Ministry Training</h3>
                  </div>
                  <div className="sbi__year-content">
                    {Object.entries(secondYearSubjects).map(([category, subjects]) => (
                      <div key={category} className="sbi__curriculum-category">
                        <h4 className="sbi__curriculum-category-title">{category}</h4>
                        <ul className="sbi__subject-list">
                          {subjects.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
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

          {/* Promo & Student Stories */}
          <motion.section id="promo" className="sbi__section sbi__section--promo" variants={fadeInUp}>
            <div className="sbi__promo-header">
              <h2 className="sbi__section-title">SBI Promo & Student Stories</h2>
              <p className="sbi__intro">Watch our promotional video and hear from our graduates</p>
            </div>

            <div className="sbi__promo-grid">
              {/* Main Promo Video */}
              <motion.div className="sbi__promo-main" variants={fadeInUp}>
                <div className="sbi__video-wrapper">
                  <iframe
                    src="https://www.youtube.com/embed/RqvB31_LNbw"
                    title="SBI Promo Video"
                    style={{ border: 0 }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="sbi__video-iframe"
                  />
                </div>
                <div className="sbi__video-info">
                  <h3>Watch Preview</h3>
                  <p>Discover what makes SBI a transformative experience for ministry training</p>
                </div>
              </motion.div>

              {/* Student Testimony */}
              <motion.div className="sbi__promo-testimony" variants={fadeInUp}>
                <div className="sbi__video-wrapper">
                  <iframe
                    src="https://www.youtube.com/embed/cjPARrSYots"
                    title="Student Testimony"
                    style={{ border: 0 }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="sbi__video-iframe"
                  />
                </div>
                <div className="sbi__video-info">
                  <h3>Student Testimony</h3>
                  <p>Hear from graduates who are impacting nations for the Kingdom</p>
                </div>
              </motion.div>
            </div>

            {/* CTA */}
            <div className="sbi__promo-cta">
              <h3>Ready to Start Your Journey?</h3>
              <p>Join our graduates who are impacting nations for the Kingdom of God</p>
              <button type="button" className="sbi__btn sbi__btn--primary sbi__btn--large">
                Application Closed
              </button>
            </div>
          </motion.section>

          {/* Admissions */}
          <motion.section id="admissions" className="sbi__section sbi__section--admissions" variants={fadeInUp}>
            <div className="sbi__admissions-header">
              <h2 className="sbi__section-title">Admissions & Tuition</h2>
              <p className="sbi__intro">
                SBI is a full-time, in-person program in Johannesburg, South Africa. We welcome passionate believers ready to pursue revival and ministry.
              </p>
              <div className="sbi__deadline-badge" role="status" aria-label="Application deadline to be announced">
                <span className="sbi__deadline-label">Application Deadline</span>
                <span className="sbi__deadline-date">To be announced</span>
              </div>
            </div>

            <div className="sbi__admissions-main">
              <motion.div className="sbi__journey-card" variants={fadeInLeft} whileHover={{ y: -4 }}>
                <div className="sbi__admissions-card-accent" aria-hidden="true" />
                <div className="sbi__admissions-card-inner">
                  <span className="sbi__admissions-card-number">01</span>
                  <h3>Your Application Journey</h3>
                  <ol className="sbi__journey-timeline">
                    <li className="sbi__timeline-step">
                      <span className="sbi__step-number" aria-hidden="true">1</span>
                      <div className="sbi__step-content">
                        <h4>Submit Application</h4>
                        <p>Complete the online application form with your details</p>
                      </div>
                    </li>
                    <li className="sbi__timeline-step">
                      <span className="sbi__step-number" aria-hidden="true">2</span>
                      <div className="sbi__step-content">
                        <h4>Interview</h4>
                        <p>Meet with our admissions team to discuss your calling</p>
                      </div>
                    </li>
                    <li className="sbi__timeline-step">
                      <span className="sbi__step-number" aria-hidden="true">3</span>
                      <div className="sbi__step-content">
                        <h4>Acceptance</h4>
                        <p>Receive your official acceptance letter</p>
                      </div>
                    </li>
                    <li className="sbi__timeline-step">
                      <span className="sbi__step-number" aria-hidden="true">4</span>
                      <div className="sbi__step-content">
                        <h4>Enrollment</h4>
                        <p>Complete registration and payment to secure your spot</p>
                      </div>
                    </li>
                  </ol>
                </div>
              </motion.div>

              <motion.div className="sbi__tuition-card" variants={fadeInRight} whileHover={{ y: -4 }}>
                <div className="sbi__admissions-card-accent" aria-hidden="true" />
                <div className="sbi__admissions-card-inner">
                  <span className="sbi__admissions-card-number">02</span>
                  <h3>Tuition Breakdown</h3>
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
                    <button type="button" className="sbi__btn sbi__btn--primary">
                      Application Closed
                    </button>
                    <a href="mailto:sbi@nbcfc.org.za?subject=Admissions%20Question" className="sbi__btn sbi__btn--secondary">
                      Email Admissions
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="sbi__requirements-wrapper">
              <motion.div className="sbi__requirements-card" variants={fadeInUp} whileHover={{ y: -4 }}>
                <div className="sbi__admissions-card-accent" aria-hidden="true" />
                <div className="sbi__admissions-card-inner">
                  <span className="sbi__admissions-card-number">03</span>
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
              <motion.div className="sbi__disclaimer-card" variants={fadeInUp}>
                <p><strong>Important:</strong> Tuition does not include accommodation, food, transport, or books. Students are responsible for their own living expenses and study materials.</p>
              </motion.div>
            </div>
          </motion.section>

          {/* Scholarship */}
          <motion.section id="scholarship" className="sbi__section sbi__section--scholarship" variants={fadeInUp}>
            <div className="sbi__scholarship-header">
              <h2 className="sbi__section-title">Scholarship Opportunities</h2>
              <p className="sbi__intro">
                SBI offers scholarships to eligible students. Review the guidelines below and complete the application process.
              </p>
              <div className="sbi__scholarship-deadline-badge" role="status" aria-label="Scholarship deadline to be announced">
                <span className="sbi__deadline-label">Scholarship Deadline</span>
                <span className="sbi__deadline-date">To be announced</span>
              </div>
            </div>

            <div className="sbi__scholarship-main">
              <motion.div className="sbi__scholarship-guidelines-card" variants={fadeInLeft} whileHover={{ y: -4 }}>
                <div className="sbi__scholarship-card-accent" aria-hidden="true" />
                <div className="sbi__scholarship-card-inner">
                  <span className="sbi__scholarship-card-number">01</span>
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
                  <span className="sbi__scholarship-card-number">02</span>
                  <h3>Application Process</h3>
                  <p className="sbi__apply-subtitle">2-Step Submission Process</p>
                  <ol className="sbi__apply-steps">
                    <li className="sbi__apply-step">
                      <span className="sbi__apply-step-number" aria-hidden="true">1</span>
                      <div className="sbi__apply-step-content">
                        <h4>Complete the Online Form</h4>
                        <p>Fill out the scholarship application with your details</p>
                        <a href={SCHOLARSHIP_FORM} target="_blank" rel="noopener noreferrer" className="sbi__apply-link">
                          Open Application Form →
                        </a>
                      </div>
                    </li>
                    <li className="sbi__apply-step">
                      <span className="sbi__apply-step-number" aria-hidden="true">2</span>
                      <div className="sbi__apply-step-content">
                        <h4>Submit Your 1-Minute Video</h4>
                        <p>Record a short video sharing your passion for ministry</p>
                        <a href="mailto:sbi@nbcfc.org.za?subject=Scholarship Video Submission" className="sbi__apply-link">
                          Email to sbi@nbcfc.org.za →
                        </a>
                      </div>
                    </li>
                  </ol>
                  <div className="sbi__apply-action">
                    <button type="button" className="sbi__btn sbi__btn--primary">
                      Application Closed
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div className="sbi__scholarship-info" variants={fadeInUp}>
              <p><strong>Scholarship Awards:</strong> Scholarship amounts are determined by the SBI Scholarship Review Committee and may increase up to full tuition coverage based on financial need and merit.</p>
            </motion.div>
          </motion.section>

          {/* Sponsor */}
          <motion.section id="sponsor" className="sbi__section sbi__section--sponsor" variants={fadeInUp}>
            <div className="sbi__sponsor-header">
              <h2 className="sbi__section-title">Sponsor a Revivalist</h2>
              <p className="sbi__intro">
                Make a lasting impact by sponsoring a student&apos;s tuition for a year. SBI will allocate sponsorships to selected students.
              </p>
              <div className="sbi__sponsor-amount-badge">
                <span className="sbi__sponsor-amount-label">Full Year Sponsorship</span>
                <span className="sbi__sponsor-amount-value">R 14,750</span>
              </div>
            </div>

            <div className="sbi__sponsor-main">
              <motion.div className="sbi__sponsor-impact-card" variants={fadeInLeft} whileHover={{ y: -4 }}>
                <div className="sbi__sponsor-card-accent" aria-hidden="true" />
                <div className="sbi__sponsor-card-inner">
                  <span className="sbi__sponsor-card-number">01</span>
                  <h3>Your Impact</h3>
                  <ul className="sbi__impact-list">
                    <li className="sbi__impact-item">
                      <span className="sbi__impact-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__impact-content">
                        <strong>Full Year Coverage</strong>
                        <span>Your support covers a complete year of tuition and ministry training for one student</span>
                      </div>
                    </li>
                    <li className="sbi__impact-item">
                      <span className="sbi__impact-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__impact-content">
                        <strong>Practical Ministry</strong>
                        <span>Students participate weekly in outreach and hands-on ministry experience</span>
                      </div>
                    </li>
                    <li className="sbi__impact-item">
                      <span className="sbi__impact-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__impact-content">
                        <strong>Leadership Development</strong>
                        <span>Comprehensive leadership training with strong biblical foundations</span>
                      </div>
                    </li>
                    <li className="sbi__impact-item">
                      <span className="sbi__impact-check" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <div className="sbi__impact-content">
                        <strong>Kingdom Impact</strong>
                        <span>Equipping revivalists who will impact nations for the Kingdom of God</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </motion.div>

              <motion.div className="sbi__sponsor-banking-card" variants={fadeInRight} whileHover={{ y: -4 }}>
                <div className="sbi__sponsor-card-accent" aria-hidden="true" />
                <div className="sbi__sponsor-card-inner">
                  <span className="sbi__sponsor-card-number">02</span>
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
            <h2 className="sbi__section-title">Frequently Asked Questions</h2>
            <div className="sbi__faq-list">
              {faqs.map((faq) => (
                <details key={faq.q} className="sbi__faq-item">
                  <summary className="sbi__faq-question">{faq.q}</summary>
                  <p className="sbi__faq-answer">{faq.a}</p>
                </details>
              ))}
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
              <button type="button" className="sbi__btn sbi__btn--primary sbi__btn--large">
                Application Closed
              </button>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}

export default SBI;
