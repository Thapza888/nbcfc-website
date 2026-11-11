"use client";

// Contact Page
// Programmer: Thapza

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    const fullName = [formData.firstName, formData.surname].filter(Boolean).join(' ');

    try {
      const res = await fetch('/api/contact-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName || 'N/A',
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject || 'Heartbeat Conference Waiting List',
          message: formData.message || ''
        })
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Unable to send your message. Please email admin@nbcfc.org.za.');
      }

      setStatus({ type: 'success', message: 'Thank you for your message! We will get back to you soon.' });
      setFormData({
        firstName: '',
        surname: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'An unexpected error occurred. Please email admin@nbcfc.org.za.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero__overlay"></div>
        <div className="contact-hero__content">
          <h1 className="contact-hero__title">Contact Us</h1>
          <p className="contact-hero__subtitle">We’d love to hear from you</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="contact-info" id="contact-details">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <Phone size={40} />
              <h3>Phone</h3>
              <p>+1 (555) 123-4567</p>
              <span className="info-label">Mon-Fri: 9am - 5pm</span>
            </div>
            <div className="info-card">
              <Mail size={40} />
              <h3>Email</h3>
              <p>info@nbcfc.org</p>
              <span className="info-label">We’ll respond within 24 hours</span>
            </div>
            <div className="info-card">
              <MapPin size={40} />
              <h3>Location</h3>
              <p>123 Church Street</p>
              <span className="info-label">City, State 12345</span>
            </div>
            <div className="info-card">
              <Clock size={40} />
              <h3>Office Hours</h3>
              <p>Monday - Friday</p>
              <span className="info-label">9:00 AM - 5:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <div className="container">
          <div className="form-wrapper">
            <div className="form-header">
              <MessageSquare size={40} />
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we’ll get back to you as soon as possible.</p>
            </div>
            <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="surname">Surname *</label>
                  <input
                    type="text"
                    id="surname"
                    name="surname"
                    value={formData.surname}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Cellphone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="Heartbeat Conference Waiting List">Heartbeat Conference Waiting List</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Prayer Request">Prayer Request</option>
                    <option value="Counseling">Counseling</option>
                    <option value="Small Groups">Small Groups</option>
                    <option value="Kids Ministry">Kids Ministry</option>
                    <option value="Youth Ministry">Youth Ministry</option>
                    <option value="Volunteering">Volunteering</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                ></textarea>
              </div>
              {status.message && (
                <div className={`form-status form-status--${status.type}`}>
                  {status.message}
                </div>
              )}
              <button type="submit" className="submit-button" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send Message'} <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map">
        <div className="container">
          <h2 className="section-title">Find Us</h2>
          <div className="map-placeholder">
            <MapPin size={48} />
            <p>123 Church Street, City, State 12345</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
