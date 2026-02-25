// Programmer by Thapza
"use client";
import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import './NextSteps.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

/* Section separator – small Growth Track logo image between sections */
const LOGO_DIVIDER_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/3eea8eed-e944-462e-9ebd-ee589bbd7b7d/c65bacd5-13be-4869-82b3-11c6de1dc396.png?content-type=image%2Fpng';

const LogoDivider = () => (
  <div className="section-logo-divider" aria-hidden="true">
    <img
      src={LOGO_DIVIDER_IMAGE}
      alt=""
      className="section-logo-divider__img"
    />
  </div>
);

/* Hero: many small logos via single div + multiple CSS backgrounds (no DOM flood) */

const NextStepsComponent = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [activeSectionId, setActiveSectionId] = useState('your-journey');
  const [isPastHero, setIsPastHero] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeDetailStep, setActiveDetailStep] = useState(0);

  // Growth Track: Step 1 = 1st Sunday, Step 2 = 2nd Sunday, Step 3 = 3rd Sunday of the month.
  // Computed once per render to avoid hydration mismatch and ensure consistent state.
  const journeyState = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayMs = today.getTime();

    const getNthSunday = (n) => {
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      const firstSunday =
        firstDay.getDay() === 0
          ? firstDay
          : new Date(
              firstDay.getTime() + (7 - firstDay.getDay()) * 24 * 60 * 60 * 1000
            );
      return new Date(
        firstSunday.getFullYear(),
        firstSunday.getMonth(),
        firstSunday.getDate() + (n - 1) * 7
      );
    };

    const sun1 = getNthSunday(1);
    const sun2 = getNthSunday(2);
    const sun3 = getNthSunday(3);
    const sun1Ms = sun1.getTime();
    const sun2Ms = sun2.getTime();
    const sun3Ms = sun3.getTime();

    const nextUpcomingIndex =
      todayMs < sun1Ms ? 0
      : todayMs < sun2Ms ? 1
      : todayMs < sun3Ms ? 2
      : 0; // On or after 3rd Sunday → Step 1 next month

    const isCompleted = (stepIndex) => {
      const thatSunday = getNthSunday(stepIndex + 1);
      return todayMs > thatSunday.getTime();
    };

    const isTodayStep = (stepIndex) => {
      const thatSunday = getNthSunday(stepIndex + 1);
      return todayMs === thatSunday.getTime();
    };

    return {
      nextUpcomingIndex,
      isCompleted: (i) => isCompleted(i),
      isTodayStep: (i) => isTodayStep(i),
    };
  }, []); // Recompute daily would require a date key; empty deps = stable for session

  // Timeline nav: only show after hero (must not cross into hero section)
  useEffect(() => {
    const checkPastHero = () => {
      const hero = document.querySelector('.next-steps-hero');
      if (!hero) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      setIsPastHero(heroBottom < 0);
    };
    checkPastHero();
    window.addEventListener('scroll', checkPastHero, { passive: true });
    return () => window.removeEventListener('scroll', checkPastHero);
  }, []);

  // Scroll spy: update timeline nav highlight based on section in view
  const sectionIds = ['your-journey', 'fast-track', 'locations', 'why', 'faqs', 'step-detail', 'quick-links'];
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Smooth scroll to timeline function
  const scrollToTimeline = () => {
    const timelineSection = document.querySelector('.timeline-section');
    if (timelineSection) {
      timelineSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Add highlight animation
      setTimeout(() => {
        timelineSection.classList.add('scrolled-to');
        setTimeout(() => {
          timelineSection.classList.remove('scrolled-to');
        }, 2000);
      }, 500);
    }
  };

  // Notification functions
  const showWaitNotification = (stepTitle) => {
    setNotificationMessage(`This step's session has already passed for this month. Please wait for the next cycle to register for "${stepTitle}".`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
  };

  const handleRegistration = (registrationLink) => {
    window.open(registrationLink, '_blank');
  };

  // Step icons – inline SVG for each Growth Track step
  const stepIcons = [
    // Step 1: Cross / Salvation
    <svg key="s1" width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M11 2H13V11H22V13H13V22H11V13H2V11H11V2Z" fill="currentColor"/>
    </svg>,
    // Step 2: Compass / Purpose
    <svg key="s2" width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      <path d="M16.24 7.76L14.12 14.12L7.76 16.24L9.88 9.88L16.24 7.76Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
    </svg>,
    // Step 3: People / Team
    <svg key="s3" width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z" fill="currentColor"/>
    </svg>
  ];

  // Growth Track: 3-step journey (aligned with https://www.nbcfc.co.za/growth-track)
  const steps = [
    {
      id: 1,
      title: 'Become a Member',
      subtitle: 'Step 1',
      description: 'If you\'ve recently accepted Jesus as your Savior, this is your first vital step in your faith journey. We\'ll equip you with essential tools for new believers, guide you through water baptism, and help you experience the baptism of the Holy Spirit. This step takes place every 1st Sunday of the month.',
      icon: stepIcons[0],
      color: '#458787',
      features: [
        'Understanding Salvation',
        'NBCFC\'s Story & Vision',
        'Your Faith Journey'
      ],
      action: 'Register Now',
      schedule: 'Every 1st Sunday of the Month',
      week: 1,
      registrationLink: 'https://nbcfc.churchcenter.com/registrations/events/2043262'
    },
    {
      id: 2,
      title: 'Discover Your Design',
      subtitle: 'Step 2',
      description: 'Dive into the details of your personality, discover your gifts, and begin the journey of discovering your purpose in life and how you can make a difference in the lives of others. Step Two takes place the second Sunday of every month.',
      icon: stepIcons[1],
      color: '#458787',
      features: [
        'Our Beliefs & Values',
        'Church Membership',
        'The NBCFC Family'
      ],
      action: 'Register Now',
      schedule: 'Every 2nd Sunday of the Month',
      week: 2,
      registrationLink: 'https://nbcfc.churchcenter.com/registrations/events/2068576'
    },
    {
      id: 3,
      title: 'Join a Team',
      subtitle: 'Step 3',
      description: 'Find out what it means to make a difference with NBCFC and connect to the opportunities available at NBCFC to live out your purpose and serve others by using your God-given gifts.',
      icon: stepIcons[2],
      color: '#5d9c7e',
      features: [
        'Spiritual Gifts Assessment',
        'Serving Opportunities',
        'Finding Your Purpose'
      ],
      action: 'Register Now',
      schedule: 'Every 3rd Sunday of the Month',
      week: 3,
      registrationLink: 'https://nbcfc.churchcenter.com/registrations/events/2068591'
    }
  ];


  // Ensure we never read outside the steps array
  const safeActiveStepIndex = Math.min(
    Math.max(journeyState.nextUpcomingIndex, 0),
    steps.length - 1
  );

  const sectionNavItems = [
    { id: 'your-journey', label: 'Your Journey' },
    { id: 'fast-track', label: 'FAST TRACK' },
    { id: 'locations', label: 'Locations' },
    { id: 'why', label: 'Why Complete' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'step-detail', label: 'Step Detail' },
    { id: 'quick-links', label: 'Quick Links' }
  ];

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="next-steps-container">
      {/* ── Growth Track Hero ───────────────────────────── */}
      <section className="next-steps-hero" aria-label="Growth Track">
        {/* Base gradient + logo with glow & watermark */}
        <div className="hero-background" role="img" aria-label="Growth Track logo" />

        {/* Gold bottom accent bar */}
        <div className="hero-accent-bar" aria-hidden="true" />

        {/* Content glass panel */}
        <motion.div
          className="hero-content"
          initial={heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <h1 className="hero-tagline">Growth&nbsp;<span className="hero-tagline-nowrap">Track</span></h1>
          <p className="hero-subline">
            Three Sundays. One journey. Discover who you are, why you&rsquo;re here,
            and where you belong.
          </p>

          {/* Scroll hint */}
          <div className="hero-scroll-hint" aria-hidden="true">
            <div className="scroll-line" />
          </div>
        </motion.div>
      </section>

      {/* Timeline-style section nav (Elevation Giving style) - desktop */}
      <nav className={`growth-track-timeline-nav ${isPastHero ? 'growth-track-timeline-nav--visible' : ''}`} aria-label="Page sections">
        <div className="growth-track-timeline-nav__track" aria-hidden="true" />
        <ul className="growth-track-timeline-nav__list">
          {sectionNavItems.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <li
                key={item.id}
                className={`growth-track-timeline-nav__item${isActive ? ' growth-track-timeline-nav__item--active' : ''}`}
              >
                <button
                  type="button"
                  className={`growth-track-timeline-nav__link${isActive ? ' growth-track-timeline-nav__link--active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className="growth-track-timeline-nav__dot" aria-hidden="true" />
                  <span className="growth-track-timeline-nav__label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="next-steps-main">
      {/* Notification */}
      {showNotification && (
        <div className="notification-overlay">
          <div className="notification-card">
            <div className="notification-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V9M19 9H14V4H5V21H19V9Z" fill="#458787"/>
              </svg>
            </div>
            <div className="notification-content">
              <h4 className="notification-title">Session Passed</h4>
              <p className="notification-message">{notificationMessage}</p>
            </div>
            <button 
              className="notification-close"
              onClick={() => setShowNotification(false)}
              aria-label="Close notification"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill="#ffffff"/>
              </svg>
            </button>
          </div>
        </div>
      )}
      {/* Your Journey in 3 Steps */}
      <section id="your-journey" className="timeline-section" aria-labelledby="timeline-heading">
        <div className="container">
          <div className="timeline-header">
            <p className="timeline-eyebrow">Your Journey</p>
            <h2 id="timeline-heading" className="timeline-title">3 Steps to Purpose</h2>
            <p className="timeline-subtitle">Grow in your relationship with God, discover your design, and join a team</p>
          </div>

          {/* Journey Progress Bar */}
          <div className="journey-progress" aria-label="Journey progress">
            {steps.map((step, index) => {
              const isStepCompleted = journeyState.isCompleted(index);
              const isCurrentStep = index === journeyState.nextUpcomingIndex;
              const isTodayStep = journeyState.isTodayStep(index);
              const progressState = isStepCompleted ? 'done' : (isCurrentStep || isTodayStep) ? 'now' : 'ahead';
              return (
                <React.Fragment key={step.id}>
                  <div className={`journey-progress__step journey-progress__step--${progressState}`}>
                    <div className="journey-progress__icon">
                      {isStepCompleted ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      ) : (
                        <span>{step.id}</span>
                      )}
                    </div>
                    <span className="journey-progress__label">{step.title}</span>
                    {(isCurrentStep || isTodayStep) && <span className="journey-progress__pulse" aria-hidden="true" />}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`journey-progress__connector ${isStepCompleted ? 'journey-progress__connector--done' : ''}`} aria-hidden="true" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Current month badge */}
          <div className="timeline-month-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>{new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
            <span className="timeline-month-badge__sep">·</span>
            <span>Next up: <strong>{steps[journeyState.nextUpcomingIndex]?.title}</strong></span>
          </div>

          <div className="timeline-container">
            {steps.map((step, index) => {
              const isStepCompleted = journeyState.isCompleted(index);
              const isCurrentStep = index === journeyState.nextUpcomingIndex;
              const isTodayStep = journeyState.isTodayStep(index);
              
              return (
                <div
                  key={step.id}
                  className={`timeline-item ${isStepCompleted ? 'completed' : ''} ${isCurrentStep ? 'active' : ''} ${isTodayStep ? 'today' : ''}`}
                  style={{ '--step-index': index }}
                  data-step-id={step.id}
                >
                  <div className="timeline-content">
                    <div className="timeline-card">
                      {/* Active glow ring */}
                      {(isCurrentStep || isTodayStep) && <div className="timeline-card__glow" aria-hidden="true" />}

                      <div className="timeline-card-header">
                        {/* Step icon */}
                        <div className={`timeline-step-icon ${isStepCompleted ? 'step-icon--done' : (isCurrentStep || isTodayStep) ? 'step-icon--active' : 'step-icon--upcoming'}`}>
                          {step.icon}
                        </div>

                        <div className="timeline-title-status">
                          <div className="timeline-title-row">
                            <h4 className="timeline-step-title">{step.title}</h4>
                            <div className="timeline-status">
                              {!isStepCompleted && (isTodayStep ? (
                                <span className="status-current status-today">Today</span>
                              ) : isCurrentStep ? (
                                <span className="status-current">Next Up</span>
                              ) : (
                                <span className="status-upcoming">Upcoming</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="timeline-description">{step.description}</p>

                      <div className="timeline-features">
                        {step.features.map((feature, idx) => (
                          <div key={idx} className="timeline-feature">
                            <span className="feature-bullet" aria-hidden="true" />
                            <span className="feature-text">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="timeline-action">
                        <button
                          className={`timeline-btn ${isCurrentStep || isTodayStep ? 'btn-current' : isStepCompleted ? 'btn-completed' : 'btn-upcoming'}`}
                          onClick={() => {
                            if (!isCurrentStep && !isTodayStep) return;
                            handleRegistration(step.registrationLink);
                          }}
                          disabled={!isCurrentStep && !isTodayStep}
                          aria-disabled={!isCurrentStep && !isTodayStep}
                        >
                          {isCurrentStep || isTodayStep ? (
                            <>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              Register Now
                            </>
                          ) : isStepCompleted ? (
                            <>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              Past
                            </>
                          ) : (
                            'Coming Soon'
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* FAST TRACK - Complete all 3 steps in one day */}
      <section id="fast-track" className="fast-track-section">
        {/* Decorative background stripes */}
        <div className="fast-track-bg" aria-hidden="true">
          <div className="fast-track-bg__stripe" />
          <div className="fast-track-bg__glow" />
        </div>

        <div className="container">
          {/* Header */}
          <div className="fast-track-header">
            <div className="fast-track-eyebrow">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              Growth-track
            </div>
            <h2 className="fast-track-title">
              Fast<span className="fast-track-title__accent">Track</span>
            </h2>
            <p className="fast-track-tagline">All 3 steps. One powerful day.</p>
          </div>

          {/* Stats row */}
          <div className="fast-track-stats">
            <div className="fast-track-stat">
              <span className="fast-track-stat__number">3</span>
              <span className="fast-track-stat__label">Steps</span>
            </div>
            <div className="fast-track-stat__divider" aria-hidden="true" />
            <div className="fast-track-stat">
              <span className="fast-track-stat__number">1</span>
              <span className="fast-track-stat__label">Day</span>
            </div>
            <div className="fast-track-stat__divider" aria-hidden="true" />
            <div className="fast-track-stat">
              <span className="fast-track-stat__number">~3</span>
              <span className="fast-track-stat__label">Hours</span>
            </div>
          </div>

          {/* 3-step flow */}
          <div className="fast-track-flow">
            {[
              {
                num: '01',
                title: 'Become a Member',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M11 2H13V11H22V13H13V22H11V13H2V11H11V2Z" fill="currentColor"/>
                  </svg>
                )
              },
              {
                num: '02',
                title: 'Discover Your Design',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M16.24 7.76L14.12 14.12L7.76 16.24L9.88 9.88L16.24 7.76Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                  </svg>
                )
              },
              {
                num: '03',
                title: 'Join a Team',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z" fill="currentColor"/>
                  </svg>
                )
              }
            ].map((step, i, arr) => (
              <React.Fragment key={step.num}>
                <div className="fast-track-step">
                  <div className="fast-track-step__icon">{step.icon}</div>
                  <div className="fast-track-step__body">
                    <span className="fast-track-step__num">{step.num}</span>
                    <span className="fast-track-step__title">{step.title}</span>
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <div className="fast-track-flow__arrow" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Description + CTA */}
          <div className="fast-track-body">
            <p className="fast-track-description">
              Ready to accelerate? Complete all three steps of the Growth Track in a single power-packed session — perfect if you can&apos;t wait a full month to begin your journey.
            </p>
            <div className="fast-track-actions">
              <a
                href="https://nbcfc.churchcenter.com/registrations/events"
                target="_blank"
                rel="noopener noreferrer"
                className="fast-track-cta"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor"/>
                </svg>
                Register for Fast Track
              </a>
              <p className="fast-track-note">Registration required &middot; Limited spots available</p>
            </div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* ── Locations & Registration ─────────────────────── */}
      <section id="locations" className="locations-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Where to Find Us</p>
            <h2 className="section-heading">Locations &amp; Times</h2>
          </div>
          <div className="locations-grid">
            {/* Venue card */}
            <div className="location-card">
              {/* Decorative map dot grid */}
              <div className="location-card__map-bg" aria-hidden="true">
                {[...Array(24)].map((_, i) => <span key={i} className="location-card__dot" />)}
              </div>
              <div className="location-card__pin" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                </svg>
              </div>
              <div className="location-card__body">
                <span className="location-card__badge">Growth Track</span>
                <h3 className="location-card__name">Transformation Center</h3>
                <p className="location-card__detail">NBCFC Main Campus</p>
                <div className="location-card__chips">
                  <div className="location-chip">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    8:30 &amp; 10:30 AM
                  </div>
                  <div className="location-chip">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/><line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/></svg>
                    1st, 2nd &amp; 3rd Sunday
                  </div>
                  <div className="location-chip">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/></svg>
                    All are welcome
                  </div>
                </div>
              </div>
            </div>
            {/* Info + CTA card */}
            <div className="location-info-card">
              <div className="location-info-card__header">
                <div className="location-info-card__icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="16" r="1" fill="currentColor"/>
                  </svg>
                </div>
                <h3 className="location-info-card__heading">Need Help Finding Us?</h3>
              </div>
              <p className="location-info-card__text">
                Our Dream Team members are positioned throughout the campus every Sunday. Look for anyone in a Dream Team t-shirt and they&apos;ll point you the right way.
              </p>
              <div className="location-info-card__actions">
                <button className="location-info-card__cta" onClick={scrollToTimeline}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  View Steps &amp; Register
                </button>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="location-info-card__map-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2"/></svg>
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* ── Why Complete ────────────────────────────────── */}
      <section id="why" className="why-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">The Value</p>
            <h2 className="section-heading">Why Complete the Growth Track?</h2>
          </div>
          <div className="why-grid">
            {[
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" fill="currentColor"/></svg>, label: 'Deepen Your Faith', desc: 'Grow your relationship with God and get rooted in what you believe.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M16.24 7.76L14.12 14.12L7.76 16.24L9.88 9.88L16.24 7.76Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>, label: 'Discover Your Purpose', desc: 'Uncover your spiritual gifts and understand how God made you.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>, label: 'Join the Family', desc: 'Become an official member and connect with the NBCFC community.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>, label: 'Make an Impact', desc: 'Find your place to serve and leave an eternal mark on others.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor"/></svg>, label: 'Get Equipped', desc: 'Walk away with practical tools and resources for your journey.' },
            ].map((item, i) => (
              <div key={i} className="why-card" data-index={i}>
                <span className="why-card__bg-num" aria-hidden="true">{String(i + 1).padStart(2,'0')}</span>
                <div className="why-card__icon">{item.icon}</div>
                <div className="why-card__body">
                  <h4 className="why-card__label">{item.label}</h4>
                  <p className="why-card__desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* ── FAQs ────────────────────────────────────────── */}
      <section id="faqs" className="faqs-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Got Questions?</p>
            <h2 className="section-heading">Common Questions</h2>
          </div>
          <div className="faq-accordion">
            {[
              { q: 'Do I have to attend all three sessions?', a: 'While we highly encourage all three sessions for the full Growth Track experience, life happens. Each session builds on the previous, so completing all three will give you the best understanding of your faith, our church, and your purpose.' },
              { q: 'Can I bring my family?', a: 'Absolutely! We encourage you to bring your spouse and family members. Childcare is provided for your children during each session.' },
              { q: 'What if I miss a session?', a: "Don't worry. You can pick up where you left off the following month. Each session repeats monthly so you can complete the track at your own pace." },
              { q: 'How long is each session?', a: 'Each class is 1 hour long — easy to fit into a Sunday morning.' },
              { q: 'Is there a cost to attend?', a: 'Growth Track is completely free. We just ask that you register so we can prepare for you.' },
            ].map((item, i) => (
              <div
                key={i}
                className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}
              >
                <button
                  className="faq-item__trigger"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="faq-item__num" aria-hidden="true">Q{i + 1}</span>
                  <span className="faq-item__question">{item.q}</span>
                  <span className="faq-item__chevron" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
                <div className="faq-item__body">
                  <p className="faq-item__answer">{item.a}</p>
                </div>
              </div>
            ))}
            <div className="faq-footer">
              <p className="faq-footer__text">Still have questions?</p>
              <a href="/connect" className="faq-footer__link">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2"/></svg>
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* ── Step Detail (tab switcher) ───────────────────── */}
      <section id="step-detail" className="step-detail-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">In Depth</p>
            <h2 className="section-heading">Explore Each Step</h2>
          </div>
          {/* Tab nav */}
          <div className="step-detail-tabs" role="tablist" aria-label="Growth Track steps">
            {steps.map((step, i) => (
              <button
                key={step.id}
                role="tab"
                aria-selected={activeDetailStep === i}
                className={`step-detail-tab ${activeDetailStep === i ? 'step-detail-tab--active' : ''}`}
                onClick={() => setActiveDetailStep(i)}
              >
                <span className="step-detail-tab__num">0{step.id}</span>
                <span className="step-detail-tab__title">{step.title}</span>
              </button>
            ))}
          </div>
          {/* Panel */}
          <div className="step-detail-panel" role="tabpanel">
            <div className="step-detail-panel__icon">
              {steps[activeDetailStep].icon}
            </div>
            <div className="step-detail-panel__body">
              <h3 className="step-detail-panel__title">{steps[activeDetailStep].title}</h3>
              <p className="step-detail-panel__schedule">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                {steps[activeDetailStep].schedule}
              </p>
              <p className="step-detail-panel__desc">{steps[activeDetailStep].description}</p>
              <div className="step-detail-panel__features">
                {steps[activeDetailStep].features.map((f, i) => (
                  <div key={i} className="step-detail-feature">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Prev / Next */}
          <div className="step-detail-nav">
            <button
              className="step-detail-nav__btn"
              onClick={() => setActiveDetailStep(i => Math.max(i - 1, 0))}
              disabled={activeDetailStep === 0}
              aria-label="Previous step"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Prev
            </button>
            <span className="step-detail-nav__counter">{activeDetailStep + 1} / {steps.length}</span>
            <button
              className="step-detail-nav__btn"
              onClick={() => setActiveDetailStep(i => Math.min(i + 1, steps.length - 1))}
              disabled={activeDetailStep === steps.length - 1}
              aria-label="Next step"
            >
              Next
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* ── Quick Links ──────────────────────────────────── */}
      <section id="quick-links" className="quick-links-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Keep Exploring</p>
            <h2 className="section-heading">Quick Links</h2>
          </div>
          <div className="quick-links-grid">
            {[
              { href: '/about', label: 'About NBCFC', desc: 'Our story & values', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> },
              { href: '/sermons', label: 'Sermons', desc: 'Watch & listen', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3" /></svg> },
              { href: '/events', label: 'Events', desc: "What's happening", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
              { href: '/groups', label: 'Small Groups', desc: 'Find community', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
              { href: '/giving', label: 'Give', desc: 'Support the mission', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> },
              { href: '/connect', label: 'Connect', desc: 'Say hello to us', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
            ].map((link, i) => (
              <a key={i} href={link.href} className="quick-link">
                <div className="quick-link__icon">{link.icon}</div>
                <div className="quick-link__body">
                  <span className="quick-link__label">{link.label}</span>
                  <span className="quick-link__desc">{link.desc}</span>
                </div>
                <svg className="quick-link__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            ))}
          </div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default NextStepsComponent;
