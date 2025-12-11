// Programmer by Thapza
import React, { useState } from 'react';
import './NextSteps.css';

const NextStepsComponent = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: ''
  });

  const steps = [
    {
      id: 1,
      title: 'Connect',
      subtitle: 'Join Our Community',
      description: 'Get connected with our church family and start building meaningful relationships.',
      icon: '🤝',
      color: '#ba877c',
      features: [
        'Welcome orientation',
        'Meet & greet events',
        'Small group connections',
        'Pastor introduction'
      ],
      action: 'Join Welcome Class'
    },
    {
      id: 2,
      title: 'Grow',
      subtitle: 'Deepen Your Faith',
      description: 'Take your spiritual journey to the next level through discipleship and learning.',
      icon: '🌱',
      color: '#458787',
      features: [
        'Bible study groups',
        'Discipleship programs',
        'Spiritual growth courses',
        'Mentorship opportunities'
      ],
      action: 'Start Growing'
    },
    {
      id: 3,
      title: 'Serve',
      subtitle: 'Make a Difference',
      description: 'Use your gifts and talents to serve others and make an impact in our community.',
      icon: '❤️',
      color: '#5d9c7e',
      features: [
        'Volunteer opportunities',
        'Ministry teams',
        'Community outreach',
        'Mission trips'
      ],
      action: 'Find Your Place'
    },
    {
      id: 4,
      title: 'Lead',
      subtitle: 'Influence Others',
      description: 'Step into leadership roles and help others on their faith journey.',
      icon: '👑',
      color: '#3a6f6f',
      features: [
        'Leadership training',
        'Ministry leadership',
        'Small group leading',
        'Community impact'
      ],
      action: 'Lead Others'
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you! We\'ll be in touch soon.');
  };

  return (
    <div className="next-steps-container">
      {/* Hero Section */}
      <section className="next-steps-hero">
        <div className="hero-content">
          <h1 className="hero-title">Your Next Steps</h1>
          <p className="hero-subtitle">
            Welcome to NBCFC! We're excited to walk alongside you on your faith journey. 
            Here's how you can take your next steps with us.
          </p>
        </div>
        <div className="hero-visual">
          <div className="floating-cards">
            {steps.map((step, index) => (
              <div 
                key={step.id} 
                className={`floating-card card-${index + 1}`}
                style={{ '--delay': `${index * 0.5}s` }}
              >
                <span className="card-icon">{step.icon}</span>
                <span className="card-title">{step.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Overview */}
      <section className="steps-overview">
        <div className="container">
          <h2 className="section-title">Your Journey Starts Here</h2>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`step-card ${activeStep === index ? 'active' : ''}`}
                onClick={() => setActiveStep(index)}
                style={{ '--step-color': step.color }}
              >
                <div className="step-number">{step.id}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-subtitle">{step.subtitle}</p>
                  <p className="step-description">{step.description}</p>
                  <ul className="step-features">
                    {step.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                  <button className="step-action-btn">
                    {step.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Step View */}
      <section className="step-detail">
        <div className="container">
          <div className="step-detail-content">
            <div className="step-detail-header">
              <span className="step-icon">{steps[activeStep].icon}</span>
              <div className="step-detail-info">
                <h3 className="step-detail-title">{steps[activeStep].title}</h3>
                <p className="step-detail-subtitle">{steps[activeStep].subtitle}</p>
              </div>
            </div>
            <p className="step-detail-description">{steps[activeStep].description}</p>
            
            <div className="step-features-grid">
              {steps[activeStep].features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span className="feature-text">{feature}</span>
                </div>
              ))}
            </div>

            <div className="step-actions">
              <button className="primary-action-btn">
                {steps[activeStep].action}
              </button>
              <button className="secondary-action-btn">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <div className="container">
          <div className="form-container">
            <div className="form-header">
              <h3 className="form-title">Ready to Take Your Next Step?</h3>
              <p className="form-subtitle">
                Fill out the form below and we'll help you get started on your journey.
              </p>
            </div>
            
            <form className="next-steps-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="interest">Area of Interest</label>
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                  >
                    <option value="">Select an area</option>
                    <option value="connect">Connect - Join Community</option>
                    <option value="grow">Grow - Spiritual Growth</option>
                    <option value="serve">Serve - Volunteer</option>
                    <option value="lead">Lead - Leadership</option>
                    <option value="general">General Information</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us about yourself and what you're looking for..."
                />
              </div>
              
              <button type="submit" className="submit-btn">
                Send My Information
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links">
        <div className="container">
          <h3 className="quick-links-title">Quick Links</h3>
          <div className="quick-links-grid">
            <a href="/about" className="quick-link">
              <span className="link-icon">ℹ️</span>
              <span className="link-text">About NBCFC</span>
            </a>
            <a href="/sermons" className="quick-link">
              <span className="link-icon">📖</span>
              <span className="link-text">Sermons</span>
            </a>
            <a href="/events" className="quick-link">
              <span className="link-icon">📅</span>
              <span className="link-text">Events</span>
            </a>
            <a href="/groups" className="quick-link">
              <span className="link-icon">👥</span>
              <span className="link-text">Small Groups</span>
            </a>
            <a href="/serving" className="quick-link">
              <span className="link-icon">🤝</span>
              <span className="link-text">Volunteer</span>
            </a>
            <a href="/giving" className="quick-link">
              <span className="link-icon">💝</span>
              <span className="link-text">Give</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NextStepsComponent;
