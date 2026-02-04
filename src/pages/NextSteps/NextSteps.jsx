// Programmer by Thapza
"use client";
import React, { useState, useEffect } from 'react';
import './NextSteps.css';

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

const NextStepsComponent = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [activeSectionId, setActiveSectionId] = useState('your-journey');
  const [isPastHero, setIsPastHero] = useState(false);

  // Growth Track: Step 1 = 1st Sunday, Step 2 = 2nd Sunday, Step 3 = 3rd Sunday of the month.
  // Get the date of the Nth Sunday (n = 1, 2, or 3) of the current month (time set to start of day).
  const getNthSundayOfMonth = (n) => {
    const year = new Date().getFullYear();
    const month = new Date().getMonth();
    const firstDay = new Date(year, month, 1);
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

  // Today as date-only (midnight) for comparison.
  const getTodayDateOnly = () => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };

  // Returns 0 = Step 1, 1 = Step 2, 2 = Step 3: the step that is coming up next.
  const getNextUpcomingStep = () => {
    const today = getTodayDateOnly();
    const sun1 = getNthSundayOfMonth(1);
    const sun2 = getNthSundayOfMonth(2);
    const sun3 = getNthSundayOfMonth(3);
    if (today < sun1) return 0; // Before 1st Sunday → Step 1 next
    if (today < sun2) return 1; // On or after 1st, before 2nd → Step 2 next
    if (today < sun3) return 2; // On or after 2nd, before 3rd → Step 3 next
    return 0; // On or after 3rd Sunday → next cycle is Step 1 (next month)
  };

  // Step at index i is completed when that Sunday has already passed (we're past that date).
  const isStepCompletedByIndex = (stepIndex) => {
    const today = getTodayDateOnly();
    const thatSunday = getNthSundayOfMonth(stepIndex + 1); // step 0 → 1st Sunday, etc.
    return today > thatSunday;
  };

  // Set active step based on completion status
  useEffect(() => {
    const nextStep = getNextUpcomingStep();
    setActiveStep(nextStep);
  }, []);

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
  const sectionIds = ['your-journey', 'fast-track', 'locations', 'why', 'faqs', 'step-detail', 'testimonials', 'quick-links'];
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
    setNotificationMessage(`This step has already been completed for this month. Please wait for the next cycle to register for "${stepTitle}".`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
  };

  const handleRegistration = (registrationLink) => {
    window.open(registrationLink, '_blank');
  };

  // Growth Track: 3-step journey (aligned with https://www.nbcfc.co.za/growth-track)
  const steps = [
    {
      id: 1,
      title: 'Become a Member',
      subtitle: 'Step 1',
      description: 'If you\'ve recently accepted Jesus as your Savior, this is your first vital step in your faith journey. We\'ll equip you with essential tools for new believers, guide you through water baptism, and help you experience the baptism of the Holy Spirit. This step takes place every 1st Sunday of the month.',
      icon: '',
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
      icon: '',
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
      icon: '',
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
    Math.max(activeStep, 0),
    steps.length - 1
  );

  const sectionNavItems = [
    { id: 'your-journey', label: 'Your Journey' },
    { id: 'fast-track', label: 'FAST TRACK' },
    { id: 'locations', label: 'Locations' },
    { id: 'why', label: 'Why Complete' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'step-detail', label: 'Step Detail' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'quick-links', label: 'Quick Links' }
  ];

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="next-steps-container">
      {/* Timeline-style section nav (Elevation Giving style) - desktop */}
      <nav className={`growth-track-timeline-nav ${isPastHero ? 'growth-track-timeline-nav--visible' : ''}`} aria-label="Page sections">
        <div className="growth-track-timeline-nav__line" aria-hidden="true" />
        <ul className="growth-track-timeline-nav__list">
          {sectionNavItems.map((item) => (
            <li
              key={item.id}
              className={`growth-track-timeline-nav__item ${activeSectionId === item.id ? 'growth-track-timeline-nav__item--active' : ''}`}
            >
              <button
                type="button"
                className={`growth-track-timeline-nav__link ${activeSectionId === item.id ? 'growth-track-timeline-nav__link--active' : ''}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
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
              <h4 className="notification-title">Step Completed</h4>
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
      {/* Hero Section */}
      <section className="next-steps-hero">
        <div className="hero-background" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content">
          <h1 className="hero-tagline">Growth Track</h1>
          <div className="hero-features">
            <div className="feature-card">
              <div className="feature-label">Sessions</div>
              <div className="feature-value">8:30 & 10:30 AM</div>
            </div>
            <div className="feature-card">
              <div className="feature-label">Location</div>
              <div className="feature-value">Transformation Center</div>
            </div>
            <div className="feature-card">
              <div className="feature-label">Schedule</div>
              <div className="feature-value">1st, 2nd & 3rd Sunday</div>
            </div>
          </div>
          <div className="hero-actions">
            <button className="cta-primary" onClick={scrollToTimeline}>
              <span>View Your Journey</span>
              <div className="btn-glow"></div>
            </button>
          </div>
          <div className="hero-scroll-hint">
            <span>Scroll</span>
            <div className="scroll-line"></div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* Modern Timeline */}
      <section id="your-journey" className="timeline-section">
        <div className="container">
          <div className="timeline-header">
            <h3 className="timeline-title">Your Journey in 3 Steps</h3>
            <p className="timeline-subtitle">Grow in your relationship with God, discover your design, and join a team</p>
            <div className="timeline-current-info">
              <div className="current-month">
                <span className="month-label">Current Month:</span>
                <span className="month-value">{new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="current-week">
                <span className="week-label">Next Step:</span>
                <span className="week-value">{steps[getNextUpcomingStep()]?.title}</span>
              </div>
            </div>
          </div>
          
          <div className="timeline-container">
            {steps.map((step, index) => {
              const isStepCompleted = isStepCompletedByIndex(index);
              const isCurrentStep = index === getNextUpcomingStep();
              
              return (
                <div key={step.id} className={`timeline-item ${isStepCompleted ? 'completed' : ''} ${isCurrentStep ? 'active' : ''}`}>
                <div className="timeline-marker">
                  <div className="timeline-circle">
                    <span className="timeline-number">{step.id}</span>
                  </div>
                  <div className="timeline-line"></div>
                </div>
                
                <div className="timeline-content">
                  <div className="timeline-card">
                    <div className="timeline-card-header">
                      <div className="timeline-step-number">
                        <span className="step-number-text">Step {step.id}</span>
                      </div>
                      <div className="timeline-title-status">
                        <h4 className="timeline-step-title">{step.title}</h4>
                        <div className="timeline-status">
                          {isStepCompleted ? (
                            <span className="status-completed">Completed</span>
                          ) : isCurrentStep ? (
                            <span className="status-current">Next Up</span>
                          ) : (
                            <span className="status-upcoming">Upcoming</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="timeline-schedule">
                      <span className="schedule-info">Week {step.week} - {step.schedule}</span>
                    </div>
                    
                    <p className="timeline-description">{step.description}</p>
                    
                    <div className="timeline-features">
                      {step.features.map((feature, idx) => (
                        <div key={idx} className="timeline-feature">
                          <span className="feature-bullet"></span>
                          <span className="feature-text">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="timeline-action">
                      <button 
                        className={`timeline-btn ${isStepCompleted ? 'btn-completed' : isCurrentStep ? 'btn-current' : 'btn-upcoming'}`}
                        onClick={() => {
                          if (isStepCompleted) {
                            showWaitNotification(step.title);
                          } else if (isCurrentStep) {
                            handleRegistration(step.registrationLink);
                          }
                        }}
                      >
                        {isStepCompleted ? 'Wait for this step' : isCurrentStep ? 'Register' : 'Future Step'}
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
        <div className="container">
          <div className="fast-track-card">
            <div className="fast-track-badge">FAST TRACK</div>
            <h2 className="fast-track-title">Growth Track — FAST TRACK</h2>
            <p className="fast-track-subtitle">Complete All 3 Steps in One Day</p>
            <p className="fast-track-description">
              Are you ready to accelerate your journey? Join our FAST TRACK program designed specifically for NBCFC. Complete all three steps of the Growth Track in a single, power-packed session.
            </p>
            <ul className="fast-track-list">
              <li>Become a Member</li>
              <li>Discover Your Design</li>
              <li>Join a Team</li>
              <li>All in one convenient session</li>
            </ul>
            <a
              href="https://nbcfc.churchcenter.com/registrations/events"
              target="_blank"
              rel="noopener noreferrer"
              className="fast-track-cta"
            >
              Register for FAST TRACK
            </a>
            <p className="fast-track-note">Registration required for FAST TRACK participants</p>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* Locations & Registration */}
      <section id="locations" className="locations-registration-section">
        <div className="container">
          <h2 className="section-title-modern">Locations & Registration</h2>
          <p className="locations-description">
            Growth Track takes place at NBCFC on the first, second, and third Sunday of every month at 8:30 AM & 10:30 AM. Our Growth Track is held in our Transformation Center. Our friendly Dream Team will direct you to the venue if you need any assistance.
          </p>
          <div className="location-card-inline">
            <div>
              <strong>Transformation Center</strong>
              <p>Every 1st, 2nd & 3rd Sunday at 8:30 & 10:30 AM</p>
              <p className="location-cta-hint">Click on any step above to register</p>
            </div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* Why Complete the Growth Track? */}
      <section id="why" className="why-growth-track-section">
        <div className="container">
          <h2 className="section-title-modern">Why Complete the Growth Track?</h2>
          <ul className="why-list">
            <li>Grow in your relationship with God and understand your faith</li>
            <li>Discover your spiritual gifts and God-given purpose</li>
            <li>Connect with the NBCFC family and become a member</li>
            <li>Find where you can serve and make an eternal impact</li>
            <li>Get equipped with resources to continue your spiritual journey</li>
          </ul>
          <div className="ready-cta-block">
            <h3 className="ready-cta-title">Ready to Take Your Next Step?</h3>
            <p className="ready-cta-text">Join us for Growth Track and discover God&apos;s purpose for your life.</p>
            <button className="cta-primary" onClick={scrollToTimeline}>
              <span>Register for Growth Track</span>
              <div className="btn-glow"></div>
            </button>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* Common Questions (FAQ) */}
      <section id="faqs" className="faq-section">
        <div className="container">
          <h2 className="section-title-modern">Common Questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h4 className="faq-question">Do I have to attend all three sessions?</h4>
              <p className="faq-answer">While we highly encourage attending all three sessions to get the full Growth Track experience, we understand that life happens. Each session builds on the previous one, so completing all three will give you the best understanding of your faith, our church, and your purpose.</p>
            </div>
            <div className="faq-item">
              <h4 className="faq-question">Can I bring my family?</h4>
              <p className="faq-answer">Absolutely! We encourage you to bring your spouse and family members. Childcare is provided for your children during each session.</p>
            </div>
            <div className="faq-item">
              <h4 className="faq-question">What if I miss a session?</h4>
              <p className="faq-answer">Don&apos;t worry! You can pick up where you left off the following month. Each session repeats monthly, so you can complete the track at your own pace.</p>
            </div>
            <div className="faq-item">
              <h4 className="faq-question">How long is each section?</h4>
              <p className="faq-answer">Each class is 1 hour long.</p>
            </div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* Detailed Step View */}
      <section id="step-detail" className="step-detail">
        <div className="container">
          <div className="step-detail-content">
            <div className="step-detail-header">
              <div className="step-detail-info">
                <h3 className="step-detail-title">{steps[safeActiveStepIndex].title}</h3>
              </div>
            </div>
            <p className="step-detail-description">{steps[safeActiveStepIndex].description}</p>
            
            <div className="step-features-grid">
              {steps[safeActiveStepIndex].features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="feature-text">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <h2 className="testimonials-title">What Our Members Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p className="testimonial-text">
                  "Growth Track helped me discover my purpose and connect with amazing people. The journey has been life-changing!"
                </p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4 className="author-name">Sarah M.</h4>
                    <p className="author-role">Dream Team Member</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p className="testimonial-text">
                  "Through Growth Track, I found my spiritual gifts and now serve in worship ministry. It's incredible how God works!"
                </p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4 className="author-name">David K.</h4>
                    <p className="author-role">Worship Team</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p className="testimonial-text">
                  "The Growth Track gave me the foundation I needed as a new believer. I'm so grateful for this journey!"
                </p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4 className="author-name">Maria L.</h4>
                    <p className="author-role">Small Group Leader</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LogoDivider />

      {/* Quick Links */}
      <section id="quick-links" className="quick-links">
        <div className="container">
          <h3 className="quick-links-title">Quick Links</h3>
          <div className="quick-links-grid">
            <a href="/about" className="quick-link">
              <div className="link-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="link-text">About NBCFC</span>
            </a>
            <a href="/sermons" className="quick-link">
              <div className="link-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18V5l12-2v13"/>
                  <circle cx="6" cy="18" r="3"/>
                  <circle cx="18" cy="16" r="3"/>
                </svg>
              </div>
              <span className="link-text">Sermons</span>
            </a>
            <a href="/events" className="quick-link">
              <div className="link-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <span className="link-text">Events</span>
            </a>
            <a href="/groups" className="quick-link">
              <div className="link-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <span className="link-text">Small Groups</span>
            </a>
            <a href="/giving" className="quick-link">
              <div className="link-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <span className="link-text">Give</span>
            </a>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default NextStepsComponent;
