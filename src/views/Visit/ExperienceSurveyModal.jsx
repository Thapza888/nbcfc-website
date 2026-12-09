// Programmer by Thapza
// First-visit experience survey — 4-step flow in a mobile-first bottom sheet.
// Steps: improve → enjoy → comeback → extra, then success.
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';
import './ExperienceSurveyModal.css';

const STEPS = [
  {
    id: 'improve',
    question: 'What’s one thing we could do better?',
    placeholder: 'Be honest — we can take it.',
  },
  {
    id: 'enjoy',
    question: 'What did you enjoy most about your experience with us?',
    placeholder: 'Worship, the message, the people…',
  },
  {
    id: 'comeback',
    question: 'What would make you want to come back?',
    placeholder: 'Anything that would bring you through the doors again.',
  },
  {
    id: 'extra',
    question: 'Anything else you’d like to add?',
    placeholder: 'Any additional feedback — this box is yours.',
  },
];

const emptyAnswers = () => ({ improve: '', enjoy: '', comeback: '', extra: '', website: '' });

export default function ExperienceSurveyModal({ open, onClose }) {
  const closeRef = useRef(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [error, setError] = useState('');

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [open ]);

  // Esc closes + initial focus lands on the close button
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const resetAfterClose = () => {
    onClose();
    // Reset after the exit animation so the next open starts clean.
    setTimeout(() => {
      setStep(0);
      setAnswers(emptyAnswers());
      setStatus('idle');
      setError('');
    }, 300);
  };

  const setAnswer = (id, value) =>
    setAnswers((prev) => ({ ...prev, [id]: value }));

  const handleSubmit = async () => {
    setError('');
    setStatus('submitting');
    try {
      const res = await fetch('/api/experience-survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, pageUrl: window.location.href }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Something went wrong. Please try again.');
      }
      setStatus('success');
      trackEvent('experience_survey_complete');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const goNext = () => {
    if (isLast) handleSubmit();
    else setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="xp-survey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={resetAfterClose}
        >
          <motion.div
            className="xp-survey__sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="xp-survey-title"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="xp-survey__grabber" aria-hidden="true" />

            <button
              ref={closeRef}
              type="button"
              className="xp-survey__close"
              aria-label="Close survey"
              onClick={resetAfterClose}
            >
              <X size={20} strokeWidth={2} />
            </button>

            {status === 'success' ? (
              <div className="xp-survey__success">
                <span className="xp-survey__success-icon" aria-hidden="true">
                  <Check size={28} strokeWidth={2.5} />
                </span>
                <h2 id="xp-survey-title" className="xp-survey__title">
                  Thank you!
                </h2>
                <p className="xp-survey__placeholder">
                  Your feedback means the world to us — we read every single
                  response. Hope to see you this Sunday.
                </p>
                <div className="xp-survey__footer">
                  <button
                    type="button"
                    className="xp-survey__primary"
                    onClick={resetAfterClose}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="xp-survey__eyebrow">First Visit Survey</p>
                <h2 id="xp-survey-title" className="xp-survey__title">
                  Tell us about your experience
                </h2>

                <div className="xp-survey__progress">
                  <div className="xp-survey__progress-track" aria-hidden="true">
                    <span
                      className="xp-survey__progress-fill"
                      style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                    />
                  </div>
                  <span className="xp-survey__progress-label" aria-live="polite">
                    Step {step + 1} of {STEPS.length}
                  </span>
                </div>

                <div className="xp-survey__body" key={current.id}>
                  <label className="xp-survey__question" htmlFor={`xp-survey-${current.id}`}>
                    {current.question}
                  </label>
                  <textarea
                    id={`xp-survey-${current.id}`}
                    className="xp-survey__textarea"
                    rows={4}
                    placeholder={current.placeholder}
                    value={answers[current.id]}
                    onChange={(e) => setAnswer(current.id, e.target.value)}
                    disabled={status === 'submitting'}
                    maxLength={1500}
                  />
                  {/* Honeypot — humans never see this */}
                  <input
                    type="text"
                    name="website"
                    value={answers.website}
                    onChange={(e) => setAnswer('website', e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="xp-survey__honeypot"
                  />
                </div>

                {status === 'error' && (
                  <p className="xp-survey__error" role="alert">{error}</p>
                )}

                <div className="xp-survey__footer">
                  {step > 0 ? (
                    <button
                      type="button"
                      className="xp-survey__ghost"
                      onClick={() => { setError(''); setStatus('idle'); setStep((s) => s - 1); }}
                      disabled={status === 'submitting'}
                    >
                      Back
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="xp-survey__ghost"
                      onClick={resetAfterClose}
                    >
                      Not now
                    </button>
                  )}
                  <button
                    type="button"
                    className="xp-survey__primary"
                    onClick={goNext}
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting'
                      ? 'Sending…'
                      : isLast ? 'Submit feedback' : 'Continue'}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
