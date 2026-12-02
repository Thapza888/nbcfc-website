"use client";
// Baptism Page
// Programmer: Thapza

import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Clock, MapPin, Calendar } from 'lucide-react';
import {
  formatBaptismServiceDate,
  getBaptismResumeNote,
  getBaptismServiceIntro,
  getBaptismServiceTimesLabel,
  getNextBaptismService,
} from '../../lib/baptismDate';
import './Baptism.css';

const BAPTISM_REGISTER_URL = 'https://nbcfc.churchcenter.com/registrations/events/3418822';

const CLD = 'https://res.cloudinary.com/dzqygyvhx/image/upload';
const BAPTISM_HERO_ID = 'v1779280270/1E6A0572_qfdkxd';

/** Per-breakpoint Cloudinary crops (g_auto:subject) match hero aspect ratios in CSS */
const BAPTISM_HERO = {
  mobile: `${CLD}/c_fill,g_auto:subject,ar_3:4,w_900,q_auto:good,f_auto/${BAPTISM_HERO_ID}`,
  tablet: `${CLD}/c_fill,g_auto:subject,ar_5:4,w_1200,q_auto:good,f_auto/${BAPTISM_HERO_ID}`,
  desktop: `${CLD}/c_fill,g_auto:subject,ar_4:3,w_1920,q_auto:good,f_auto/${BAPTISM_HERO_ID}`,
};

const Baptism = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPageReady, setIsPageReady] = useState(false);
  const [nextService, setNextService] = useState(null);
  const [nextServiceDate, setNextServiceDate] = useState(null);
  const [form, setForm] = useState({ firstName: '', surname: '', email: '', question: '' });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const closeButtonRef = useRef(null);

  const closeModal = () => {
    setIsModalOpen(false);
    if (formSubmitted) {
      setFormSubmitted(false);
      setForm({ firstName: '', surname: '', email: '', question: '' });
    }
  };
  const openModal = () => setIsModalOpen(true);

  useEffect(() => {
    const date = getNextBaptismService();
    setNextServiceDate(date);
    setNextService(formatBaptismServiceDate(date));
  }, []);

  useEffect(() => {
    // Trigger the entrance animation after first render
    const raf = requestAnimationFrame(() => setIsPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', onKeyDown);
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setFormSubmitting(true);
    try {
      const res = await fetch('/api/contact-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.firstName} ${form.surname}`.trim(),
          email: form.email,
          subject: 'Baptism page question',
          message: form.question,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setFormSubmitted(true);
        setForm({ firstName: '', surname: '', email: '', question: '' });
      } else {
        alert('Failed to send message. Please try again later.');
      }
    } catch (err) {
      console.error('Baptism contact submit error', err);
      alert('Failed to send message. Please check your connection and try again.');
    } finally {
      setFormSubmitting(false);
    }
  };

  // Shown only while the next service is the first one back after a break, so
  // it announces the resume and then retires itself. Returns null otherwise.
  const resumeNote = getBaptismResumeNote(nextServiceDate);

  return (
    <div className={`baptism${isPageReady ? ' baptism--loaded' : ''}`}>
      <div className="baptism__main">
        <section className="baptism__hero page-hero" aria-label="Water Baptism">
          <div className="baptism__hero-bg page-hero__bg" aria-hidden="true">
            <picture>
              <source media="(min-width: 1024px)" srcSet={BAPTISM_HERO.desktop} />
              <source media="(min-width: 768px)" srcSet={BAPTISM_HERO.tablet} />
              <img
                src={BAPTISM_HERO.mobile}
                alt=""
                className="baptism__hero-img"
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="baptism__hero-overlay page-hero__overlay" aria-hidden="true" />
          <div className="baptism__hero-content page-hero__content">
            <div className="page-hero__text">
              <h1 className="baptism__hero-title page-hero__title">Water Baptism</h1>
              <p className="baptism__hero-subtitle page-hero__subtitle">
                Take your next step of faith with us. Water baptism is a public declaration that you follow Jesus and trust Him for salvation.
              </p>
            </div>
            <div className="baptism__hero-actions page-hero__cta">
              <a
                href={BAPTISM_REGISTER_URL}
                className="baptism__hero-btn baptism__hero-btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Register to be Baptized
              </a>
              <a href="#baptism-service-title" className="baptism__hero-btn baptism__hero-btn--ghost">
                See upcoming dates
              </a>
            </div>
          </div>
        </section>

        <section className="baptism__section" aria-labelledby="baptism-learn-title">
          <div className="baptism__container">
            <span className="baptism__section-eyebrow">Learn</span>
            <h2 id="baptism-learn-title" className="baptism__section-title">
              What is Baptism?
            </h2>
            <p className="baptism__section-intro">
              Baptism is an important step of obedience that shows others we have personally trusted Jesus for our salvation. Jesus was baptized when He was on the earth, and we do this to follow His example. When Christians are baptized, they are submerged under water to identify with the death and burial of Jesus and raised out of the water to identify with His resurrection.
            </p>
            <div className="baptism__verse">
              <BookOpen className="baptism__verse-icon" aria-hidden="true" />
              <p className="baptism__verse-text">
                “We were therefore buried with him through baptism into death in order that, just as Christ was raised from the dead through the glory of the Father, we too may live a new life.”
              </p>
              <span className="baptism__verse-ref">— Romans 6:4</span>
            </div>
          </div>
        </section>

        <section className="baptism__section baptism__section--cards" aria-labelledby="baptism-register-title">
          <div className="baptism__container">
            <span className="baptism__section-eyebrow">Get Started</span>
            <h2 id="baptism-register-title" className="baptism__section-title">
              Register Today
            </h2>
            <p className="baptism__section-intro">
              We believe that water baptism is a public declaration of three important things: you are a follower of Jesus Christ, you are beginning a changed life in Christ, and you are part of a new family.
            </p>

            <div className="baptism__cards">
              <div className="baptism__card">
                <div className="baptism__card-img-wrap baptism__card-img-wrap--show-top-more">
                  <img
                    src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1772988826/611992520_1260425426110187_1785263160865154572_n_cgzvpn.jpg"
                    alt="Baptism preparation"
                    className="baptism__card-img"
                    loading="lazy"
                  />
                  <div className="baptism__card-img-overlay" />
                </div>
                <div className="baptism__card-body">
                  <h3 className="baptism__card-title">Got You Covered</h3>
                  <p className="baptism__card-text">Our team has prepared everything you need.</p>
                </div>
              </div>

              <div className="baptism__card">
                <div className="baptism__card-img-wrap baptism__card-img-wrap--show-top">
                  <img
                    src="https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/6c366288-fc93-4b53-b90d-6f8b9939e53c/615402919_1265578912261505_4524868007534863456_n.jpg?content-type=image%2Fjpeg"
                    alt="Celebrating together"
                    className="baptism__card-img"
                    loading="lazy"
                  />
                  <div className="baptism__card-img-overlay" />
                </div>
                <div className="baptism__card-body">
                  <h3 className="baptism__card-title">Invite Loved Ones</h3>
                  <p className="baptism__card-text">Bring your friends and family to celebrate together.</p>
                </div>
              </div>

              <div className="baptism__card">
                <div className="baptism__card-img-wrap">
                  <img
                    src="https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/92976c3a-9695-4a2b-931d-7534e8395eec/611081773_1260425572776839_3836896140341159742_n.jpg?content-type=image%2Fjpeg"
                    alt="Monthly baptism service"
                    className="baptism__card-img"
                    loading="lazy"
                  />
                  <div className="baptism__card-img-overlay" />
                </div>
                <div className="baptism__card-body">
                  <h3 className="baptism__card-title">Attend a Service</h3>
                  <p className="baptism__card-text">Join us on the 4th Sunday of every month.</p>
                </div>
              </div>
            </div>

            <div className="baptism__cta-wrap">
              <a
                href={BAPTISM_REGISTER_URL}
                className="baptism__btn baptism__btn--primary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Register to be baptized at NBCFC"
              >
                Register to be Baptized
              </a>
            </div>
          </div>
        </section>

        <section className="baptism__section baptism__section--service" aria-labelledby="baptism-service-title">
          <div className="baptism__container">
            <span className="baptism__section-eyebrow">Upcoming</span>
            <h2 id="baptism-service-title" className="baptism__section-title">Next Baptism Service</h2>
            <p className="baptism__section-intro">
              {getBaptismServiceIntro(nextServiceDate)}
            </p>
            {resumeNote && (
              <p className="baptism__resume-note" role="note">
                {resumeNote}
              </p>
            )}
            <div className="baptism__service-card">
              <div className="baptism__service-date" aria-live="polite">
                {nextService ? (
                  <>
                    <div className="baptism__service-date-inner">
                      <span className="baptism__service-day">{nextService.day}</span>
                      <div className="baptism__service-month-year">
                        <span className="baptism__service-month">{nextService.month}</span>
                        <span className="baptism__service-year">{nextService.year}</span>
                      </div>
                    </div>
                    <div className="baptism__service-weekday">{nextService.weekday}</div>
                  </>
                ) : (
                  <div className="baptism__service-date-inner" aria-hidden="true">
                    <span className="baptism__service-day">—</span>
                  </div>
                )}
              </div>
              <div className="baptism__service-details">
                <div className="baptism__service-detail">
                  <div className="baptism__service-detail-icon">
                    <Clock className="baptism__service-detail-svg" aria-hidden="true" />
                  </div>
                  <div className="baptism__service-detail-content">
                    <span className="baptism__service-detail-label">Service Times</span>
                    <span className="baptism__service-detail-value">
                      {getBaptismServiceTimesLabel(nextServiceDate)}
                    </span>
                  </div>
                </div>
                <div className="baptism__service-detail">
                  <div className="baptism__service-detail-icon">
                    <MapPin className="baptism__service-detail-svg" aria-hidden="true" />
                  </div>
                  <div className="baptism__service-detail-content">
                    <span className="baptism__service-detail-label">Location</span>
                    <span className="baptism__service-detail-value">Transformation Centre</span>
                  </div>
                </div>
                <div className="baptism__service-detail">
                  <div className="baptism__service-detail-icon">
                    <Calendar className="baptism__service-detail-svg" aria-hidden="true" />
                  </div>
                  <div className="baptism__service-detail-content">
                    <span className="baptism__service-detail-label">Frequency</span>
                    <span className="baptism__service-detail-value">4th Sunday of every month</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="baptism__section baptism__section--contact-cta" aria-labelledby="baptism-contact-title">
          <div className="baptism__container">
            <h2 id="baptism-contact-title" className="baptism__section-title">Have Questions?</h2>
            <p className="baptism__section-intro">
              Ready to take your next step in water baptism but have a question? Feel free to reach out. We would love to hear from you.
            </p>
            <div className="baptism__cta-wrap">
              {/* Visible text is "Contact Us"; WCAG 2.5.3 requires the accessible
                  name to contain it, so the label leads with the visible words. */}
              <button
                type="button"
                className="baptism__btn baptism__btn--secondary"
                aria-label="Contact Us — opens the contact form"
                onClick={openModal}
              >
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </div>

      <div
        className={`baptism__modal${isModalOpen ? ' baptism__modal--open' : ''}`}
        role="dialog"
        aria-modal={isModalOpen}
        aria-labelledby="baptism-modal-title"
        aria-hidden={!isModalOpen}
      >
        <div className="baptism__modal-overlay" aria-hidden="true" onClick={closeModal} />
        <div className="baptism__modal-content" role="document" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="baptism__modal-close"
            aria-label="Close modal"
            onClick={closeModal}
            ref={closeButtonRef}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x baptism__modal-close-icon" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          <h2 className="baptism__modal-title" id="baptism-modal-title">
            Contact Us
          </h2>
          {formSubmitted ? (
            <p className="baptism__modal-success">
              Thank you. Your message has been sent and our team will get back to you soon.
            </p>
          ) : (
            <>
              <p className="baptism__modal-subtitle">
                Fill out the form below and we&apos;ll get back to you soon.
              </p>

              <form className="baptism__form" noValidate onSubmit={handleFormSubmit}>
                <div className="baptism__form-row">
                  <div className="baptism__form-group">
                    <label htmlFor="baptism-firstName">
                      First Name <span className="baptism__required">*</span>
                    </label>
                    <input
                      type="text"
                      id="baptism-firstName"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="baptism__form-group">
                    <label htmlFor="baptism-surname">
                      Surname <span className="baptism__required">*</span>
                    </label>
                    <input
                      type="text"
                      id="baptism-surname"
                      name="surname"
                      value={form.surname}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="baptism__form-group">
                  <label htmlFor="baptism-email">
                    Email <span className="baptism__required">*</span>
                  </label>
                  <input
                    type="email"
                    id="baptism-email"
                    name="email"
                    value={form.email}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="baptism__form-group">
                  <label htmlFor="baptism-question">
                    Your Question <span className="baptism__required">*</span>
                  </label>
                  <textarea
                    id="baptism-question"
                    name="question"
                    rows={5}
                    value={form.question}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <button type="submit" className="baptism__form-submit" disabled={formSubmitting}>
                  <span>{formSubmitting ? 'Sending…' : 'Send Message'}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Baptism;
