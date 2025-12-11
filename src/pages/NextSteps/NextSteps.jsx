// Programmer by Thapza
"use client";
import React, { useState, useEffect } from 'react';
import './NextSteps.css';

const NextStepsComponent = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  // Function to get current week of the month
  const getCurrentWeekOfMonth = () => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const firstSunday =
      firstDay.getDay() === 0
        ? firstDay
        : new Date(
            firstDay.getTime() + (7 - firstDay.getDay()) * 24 * 60 * 60 * 1000
          );

    const diffInMs = now.getTime() - firstSunday.getTime();

    // If we're before the first Sunday, treat it as week 1
    if (diffInMs <= 0) {
      return 1;
    }

    const weeksPassed = Math.floor(diffInMs / (7 * 24 * 60 * 60 * 1000)) + 1;
    // Always clamp between 1 and 4
    return Math.min(Math.max(weeksPassed, 1), 4);
  };

  // Function to get current step based on week
  const getCurrentStep = () => {
    const currentWeek = getCurrentWeekOfMonth();
    return currentWeek - 1; // Convert to 0-based index
  };

  // Function to get next upcoming step (for completed steps)
  const getNextUpcomingStep = () => {
    const currentWeek = getCurrentWeekOfMonth();
    const currentDate = new Date();
    const october19 = new Date(2024, 9, 19); // October 19, 2024 (month is 0-based)
    
    // If we're past October 19th and it's week 3 or later, show next step
    if (currentDate > october19 && currentWeek >= 3) {
      return 3; // Step 4 (Discover Your Place) - index 3
    }
    
    // Otherwise use normal week-based logic (0-based index)
    return Math.min(Math.max(currentWeek - 1, 0), 3);
  };

  // Set active step based on completion status
  useEffect(() => {
    const nextStep = getNextUpcomingStep();
    setActiveStep(nextStep);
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

  const steps = [
    {
      id: 1,
      title: 'Discover Christ',
      subtitle: 'New Believer',
      description: 'If you\'ve recently accepted Jesus as your Savior, this is your first vital step in your faith journey. We\'ll equip you with essential tools for new believers, guide you through water baptism, and help you experience the baptism of the Holy Spirit. **This step takes place every 1st Sunday of the Month.**',
      icon: '',
      color: '#458787',
      features: [
        'Essential tools for new believers',
        'Water baptism guidance',
        'Holy Spirit baptism experience',
        'Faith foundation building'
      ],
      action: 'Register Now',
      schedule: 'Every 1st Sunday of the Month',
      week: 1,
      registrationLink: 'https://nbcfc.churchcenter.com/registrations/events/2043262' // Step 1 - Discover Christ
    },
    {
      id: 2,
      title: 'Discover Your Church',
      subtitle: 'Discover Redemption',
      description: 'Learn about our vision and mission, who we are as a church, and become part of our family. Join this session to connect with us and make your membership official. **This step takes place every 2nd Sunday of the Month.**',
      icon: '',
      color: '#458787',
      features: [
        'Vision and mission understanding',
        'Church family connection',
        'Official membership process',
        'NBCFC culture introduction'
      ],
      action: 'Register Now',
      schedule: 'Every 2nd Sunday of the Month',
      week: 2,
      registrationLink: 'https://nbcfc.churchcenter.com/registrations/events/2068576' // Step 2 - Discover Your Church
    },
    {
      id: 3,
      title: 'Discover Your Gift',
      subtitle: 'Discover Purpose',
      description: 'Uncover your unique gifts and talents with our motivational gifts test, designed to help you find the special talents that God has placed within you. **This step takes place every 3rd Sunday of the Month.**',
      icon: '',
      color: '#5d9c7e',
      features: [
        'Motivational gifts test',
        'Unique talents discovery',
        'God-given gifts identification',
        'Purpose clarification'
      ],
      action: 'Register Now',
      schedule: 'Every 3rd Sunday of the Month',
      week: 3,
      registrationLink: 'https://nbcfc.churchcenter.com/registrations/events/2068591' // Step 3 - Discover Your Gift
    },
    {
      id: 4,
      title: 'Discover Your Place',
      subtitle: 'Discover People',
      description: 'Find your place on the Dream Team, where you can use your unique talents to serve and make an impact within the church community. **This step takes place every 4th Sunday of the Month.**',
      icon: '',
      color: '#3a6f6f',
      features: [
        'Dream Team placement',
        'Service opportunities',
        'Community impact',
        'Ministry involvement'
      ],
      action: 'Register Now',
      schedule: 'Every 4th Sunday of the Month',
      week: 4,
      registrationLink: 'https://nbcfc.churchcenter.com/registrations/events/2068593' // Step 4 - Discover Your Place
    }
  ];


  // Ensure we never read outside the steps array
  const safeActiveStepIndex = Math.min(
    Math.max(activeStep, 0),
    steps.length - 1
  );

  return (
    <div className="next-steps-container">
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
        <div className="hero-background">
          <div className="hero-gradient-overlay"></div>
          <div className="hero-pattern-overlay"></div>
          <div className="hero-accent-lines"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-main">Your Next Steps</span>
            <span className="title-accent">Begin Your Journey</span>
          </h1>
          
          <p className="hero-description">
            <strong>Next Steps</strong> is an exciting journey designed to help you discover your purpose and become a vibrant part of our church community. The best part is that you can start at any of the steps!
          </p>
          
          <div className="hero-features">
            <div className="feature-card">
              <div className="feature-label">Sessions</div>
              <div className="feature-value">8:30 AM & 10:30 AM</div>
            </div>
            <div className="feature-card">
              <div className="feature-label">Location</div>
              <div className="feature-value">Transformation Centre</div>
            </div>
            <div className="feature-card">
              <div className="feature-label">Flexible</div>
              <div className="feature-value">Start Any Step</div>
            </div>
          </div>
          
          <div className="hero-actions">
            <button className="cta-primary" onClick={scrollToTimeline}>
              <span>Start Your Journey</span>
              <div className="btn-glow"></div>
            </button>
          </div>
          
          <div className="hero-scroll-hint">
            <span>Scroll to explore</span>
            <div className="scroll-line"></div>
          </div>
        </div>
      </section>

      {/* High Modern Video Section */}
      <section className="video-section-modern">
        <div className="video-background-modern">
          <div className="video-pattern-modern"></div>
          <div className="video-gradient-modern"></div>
        </div>
        
        <div className="container">
          <div className="video-content-modern">
            <div className="video-header-modern">
              <div className="video-badge-modern">
                <span className="badge-text-modern">Next Steps</span>
              </div>
              <h3 className="video-title-modern">Watch Our Next Steps Video</h3>
              <p className="video-description-modern">
                Learn more about our Next Steps program and hear from our team about how you can discover your purpose and become part of our NBCFC family.
              </p>
            </div>
            
            <div className="video-player-modern">
              <div className="video-frame-modern">
                <iframe
                  width="100%"
                  height="400"
                  src="https://www.youtube.com/embed/zt_z--t4p00"
                  title="NBCFC Next Steps Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-overlay-modern">
                <div className="video-info-modern">
                  <span className="video-duration-modern">3:45</span>
                  <span className="video-quality-modern">HD</span>
                </div>
              </div>
            </div>
            
            <div className="video-features-modern">
              <div className="feature-grid-modern">
                <div className="feature-item-modern">
                  <div className="feature-number-modern">01</div>
                  <div className="feature-content-modern">
                    <div className="feature-label-modern">Purpose Discovery</div>
                    <div className="feature-description-modern">Discover your calling</div>
                  </div>
                </div>
                <div className="feature-item-modern">
                  <div className="feature-number-modern">02</div>
                  <div className="feature-content-modern">
                    <div className="feature-label-modern">Community Building</div>
                    <div className="feature-description-modern">Connect with others</div>
                  </div>
                </div>
                <div className="feature-item-modern">
                  <div className="feature-number-modern">03</div>
                  <div className="feature-content-modern">
                    <div className="feature-label-modern">Spiritual Growth</div>
                    <div className="feature-description-modern">Deepen your faith</div>
                  </div>
                </div>
                <div className="feature-item-modern">
                  <div className="feature-number-modern">04</div>
                  <div className="feature-content-modern">
                    <div className="feature-label-modern">Leadership Development</div>
                    <div className="feature-description-modern">Lead others forward</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Timeline */}
      <section className="timeline-section">
        <div className="container">
          <div className="timeline-header">
            <h3 className="timeline-title">Your Journey Timeline</h3>
            <p className="timeline-subtitle">Follow your path to purpose and growth</p>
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
              const currentDate = new Date();
              const october19 = new Date(2024, 9, 19); // October 19, 2024
              const isStepCompleted = (index === 2 && currentDate > october19) || index < getNextUpcomingStep();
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


      {/* Detailed Step View */}
      <section className="step-detail">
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

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="testimonials-title">What Our Members Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p className="testimonial-text">
                  "Next Steps helped me discover my purpose and connect with amazing people. The journey has been life-changing!"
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
                  "Through Next Steps, I found my spiritual gifts and now serve in worship ministry. It's incredible how God works!"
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
                  "The Next Steps program gave me the foundation I needed as a new believer. I'm so grateful for this journey!"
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

      {/* Quick Links */}
      <section className="quick-links">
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
  );
};

export default NextStepsComponent;
