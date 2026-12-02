'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Registration for a single event, rendered on that event's own page.
 *
 * The form exists because the Microsoft Forms link the church first used asked
 * every visitor to sign in to a Microsoft account before it would open. This
 * posts to /api/event-registration, which mails the church office. No account,
 * no redirect, and the visitor never leaves nbcfc.co.za.
 *
 * Which events show it, the heading, the intro, the service times and the guest
 * limit all come from `registrationForm` in src/data/events.js, so nothing here
 * is specific to New Year's Eve.
 */
export default function EventRegistrationForm({ event }) {
  const config = event?.registrationForm;
  const serviceOptions = Array.isArray(config?.serviceOptions) ? config.serviceOptions : [];
  const maxGuests = Number(config?.maxGuests) > 0 ? Number(config.maxGuests) : 10;

  const [form, setForm] = useState(() => ({
    firstName: '',
    lastName: '',
    email: '',
    cellphone: '',
    service: serviceOptions[0] || '',
    guests: '1',
    website: '', // honeypot
  }));
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [error, setError] = useState('');
  const successRef = useRef(null);

  // Move focus to the confirmation so screen readers announce the result
  // instead of leaving the caret on a button that no longer exists.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  if (!config) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('submitting');

    try {
      const res = await fetch('/api/event-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, eventId: event.id }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setError(data?.error || 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }

      setStatus('success');
    } catch {
      setError('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  const eventDate = event?.date
    ? new Date(event.date).toLocaleDateString('en-ZA', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <section id="register" className="event-register" aria-labelledby="event-register-title">
      {status === 'success' ? (
        <div
          className="event-register__done"
          ref={successRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
        >
          <h2 id="event-register-title" className="event-register__title">
            You&rsquo;re registered
          </h2>
          <p className="event-register__intro">
            We have your details for the {form.service} service on {eventDate}. The church office
            has been notified. If anything changes, please get in touch with us.
          </p>
        </div>
      ) : (
        <>
          <h2 id="event-register-title" className="event-register__title">
            {config.heading}
          </h2>
          <p className="event-register__intro">{config.intro}</p>

          <form className="event-register__form" onSubmit={handleSubmit}>
            <div className="event-register__row">
              <div className="event-register__field">
                <label htmlFor="event-register-first-name">First name</label>
                <input
                  id="event-register-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={handleChange}
                  maxLength={80}
                  required
                />
              </div>
              <div className="event-register__field">
                <label htmlFor="event-register-last-name">Surname</label>
                <input
                  id="event-register-last-name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={handleChange}
                  maxLength={80}
                  required
                />
              </div>
            </div>

            <div className="event-register__row">
              <div className="event-register__field">
                <label htmlFor="event-register-email">Email</label>
                <input
                  id="event-register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={160}
                  required
                />
              </div>
              <div className="event-register__field">
                <label htmlFor="event-register-cellphone">Cellphone</label>
                <input
                  id="event-register-cellphone"
                  name="cellphone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="071 234 5678"
                  value={form.cellphone}
                  onChange={handleChange}
                  maxLength={20}
                  required
                />
              </div>
            </div>

            <fieldset className="event-register__services">
              <legend>Which service?</legend>
              <div className="event-register__service-options">
                {serviceOptions.map((option) => (
                  <label
                    key={option}
                    className={`event-register__service${
                      form.service === option ? ' event-register__service--selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="service"
                      value={option}
                      checked={form.service === option}
                      onChange={handleChange}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="event-register__field event-register__field--guests">
              <label htmlFor="event-register-guests">How many people?</label>
              <select
                id="event-register-guests"
                name="guests"
                value={form.guests}
                onChange={handleChange}
              >
                {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={String(n)}>
                    {n === 1 ? 'Just me' : `${n} people`}
                  </option>
                ))}
              </select>
            </div>

            {/* Honeypot — hidden from people, fills up for bots. */}
            <div className="event-register__honeypot" aria-hidden="true">
              <label htmlFor="event-register-website">Website</label>
              <input
                id="event-register-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            {status === 'error' && (
              <p className="event-register__error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="event-register__submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending…' : 'Register'}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
