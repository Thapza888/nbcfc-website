'use client';

import React, { memo, useCallback, useEffect, useId, useRef, useState } from 'react';
import './WebsiteFeedbackFab.css';

/** Set true after testing — hides tab for rest of browser session after submit */
const HIDE_TAB_AFTER_SUBMIT = true;

const STORAGE_THANKS_SESSION = 'nbcfc-website-feedback-thanks';

const STAR_LABELS = [
  '1 star — needs improvement',
  '2 stars',
  '3 stars — okay',
  '4 stars — good',
  '5 stars — excellent',
];

function WebsiteFeedbackFab() {
  const titleId = useId();
  const panelRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [thanks, setThanks] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      if (!HIDE_TAB_AFTER_SUBMIT) {
        sessionStorage.removeItem(STORAGE_THANKS_SESSION);
        return;
      }
      if (sessionStorage.getItem(STORAGE_THANKS_SESSION)) {
        setHidden(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t = window.setTimeout(() => {
      const first = panelRef.current?.querySelector(
        'button:not([disabled]), input:not([type="hidden"]), textarea'
      );
      first?.focus();
    }, 120);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const resetForm = useCallback(() => {
    setRating(0);
    setHoverRating(0);
    setName('');
    setEmail('');
    setComment('');
    setHoneypot('');
    setError('');
  }, []);

  const closePanel = useCallback(() => {
    setOpen(false);
    if (!thanks) setError('');
  }, [thanks]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (rating < 1 || rating > 5) {
      setError('Please tap a star rating before you send.');
      return;
    }
    if (comment.trim().length < 3) {
      setError('Please add a short comment about your experience.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/website-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating,
          comment: comment.trim(),
          name: name.trim(),
          email: email.trim(),
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          website: honeypot,
        }),
      });

      const raw = await res.text();
      let json = {};
      if (raw) {
        try {
          json = JSON.parse(raw);
        } catch {
          json = { success: false, error: raw.slice(0, 200) };
        }
      }

      if (res.ok && json.success) {
        setThanks(true);
        resetForm();
        if (HIDE_TAB_AFTER_SUBMIT) {
          try {
            sessionStorage.setItem(STORAGE_THANKS_SESSION, String(Date.now()));
          } catch {
            /* ignore */
          }
        }
        window.setTimeout(() => {
          setOpen(false);
          setThanks(false);
          if (HIDE_TAB_AFTER_SUBMIT) {
            setHidden(true);
          }
        }, 2200);
      } else {
        setError(
          json.error ||
            `Could not send feedback (${res.status}). Please try again or check Mailgun settings.`
        );
      }
    } catch (err) {
      console.error('Website feedback submit error', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (HIDE_TAB_AFTER_SUBMIT && hidden) return null;

  const displayRating = hoverRating || rating;

  return (
    <>
      <div className={`website-feedback-fab${open ? ' website-feedback-fab--open' : ''}`}>
        <button
          type="button"
          className="website-feedback-fab__tab"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          Rate our website
        </button>
      </div>

      <div
        className={`website-feedback-fab__backdrop${open ? ' website-feedback-fab__backdrop--visible' : ''}`}
        aria-hidden={!open}
        onClick={closePanel}
      />

      <aside
        ref={panelRef}
        className={`website-feedback-fab__panel${open ? ' website-feedback-fab__panel--visible' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={!open}
      >
        <div className="website-feedback-fab__panel-head">
          <div>
            <h2 id={titleId} className="website-feedback-fab__panel-title">
              Rate our website
            </h2>
            <p className="website-feedback-fab__panel-sub">
              Your feedback helps us improve NBCFC online. Responses go to our team.
            </p>
          </div>
          <button
            type="button"
            className="website-feedback-fab__close"
            onClick={closePanel}
            aria-label="Close feedback panel"
          >
            ×
          </button>
        </div>

        {thanks ? (
          <div className="website-feedback-fab__success">
            <h3>Thank you!</h3>
            <p>We appreciate you taking a moment to rate our site.</p>
          </div>
        ) : (
          <form className="website-feedback-fab__form" onSubmit={handleSubmit}>
            <div>
              <span className="website-feedback-fab__label" id={`${titleId}-stars`}>
                How would you rate your experience?
              </span>
              <div
                className="website-feedback-fab__stars"
                role="radiogroup"
                aria-labelledby={`${titleId}-stars`}
              >
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`website-feedback-fab__star${
                      value <= displayRating ? ' website-feedback-fab__star--active' : ''
                    }`}
                    aria-label={STAR_LABELS[value - 1]}
                    aria-pressed={rating === value}
                    onClick={() => setRating(value)}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    onFocus={() => setHoverRating(value)}
                    onBlur={() => setHoverRating(0)}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="website-feedback-fab__label" htmlFor={`${titleId}-comment`}>
                Comments <span aria-hidden="true">*</span>
              </label>
              <textarea
                id={`${titleId}-comment`}
                className="website-feedback-fab__textarea"
                value={comment}
                onChange={(ev) => setComment(ev.target.value)}
                placeholder="What worked well? What could be better?"
                required
                minLength={3}
                maxLength={1500}
                rows={4}
              />
            </div>

            <div>
              <label className="website-feedback-fab__label" htmlFor={`${titleId}-name`}>
                Name (optional)
              </label>
              <input
                id={`${titleId}-name`}
                className="website-feedback-fab__input"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(ev) => setName(ev.target.value)}
                maxLength={120}
              />
            </div>

            <div>
              <label className="website-feedback-fab__label" htmlFor={`${titleId}-email`}>
                Email (optional)
              </label>
              <input
                id={`${titleId}-email`}
                className="website-feedback-fab__input"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                maxLength={200}
              />
            </div>

            <input
              type="text"
              name="website"
              className="website-feedback-fab__hp"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(ev) => setHoneypot(ev.target.value)}
              aria-hidden="true"
            />

            {error ? (
              <p className="website-feedback-fab__error" role="alert">
                {error}
              </p>
            ) : null}

            <button type="submit" className="website-feedback-fab__submit" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send feedback'}
            </button>
          </form>
        )}
      </aside>
    </>
  );
}

export default memo(WebsiteFeedbackFab);
