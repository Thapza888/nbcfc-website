"use client";

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import './SurveyPopup.css';

const SURVEY_DISMISSED_KEY = 'nbcfc-beyond-survey-dismissed';
const SURVEY_PATH = '/Beyond-survey';

export default function SurveyPopup({ delay = 8000 }) {
  const [visible, setVisible] = useState(false);

  const dismissPopup = useCallback(() => {
    try {
      sessionStorage.setItem(SURVEY_DISMISSED_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SURVEY_DISMISSED_KEY)) return;
    } catch {
      // sessionStorage unavailable — still allow popup
    }

    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const handleClose = useCallback(() => dismissPopup(), [dismissPopup]);
  const handleTake = useCallback(() => dismissPopup(), [dismissPopup]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, handleClose]);

  if (!visible) return null;

  return (
    <div
      className="survey-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Beyond Conference survey invitation"
      onClick={handleClose}
    >
      <div className="survey-popup" onClick={(e) => e.stopPropagation()}>
        <button className="survey-popup-close" onClick={handleClose} aria-label="Close survey invitation">×</button>
        <div className="survey-popup-content">
          <h3 className="survey-popup-title">Share your Beyond Conference feedback</h3>
          <p className="survey-popup-desc">
            Help us improve next year&apos;s conference. The survey takes about 5 minutes.
          </p>

          <div className="survey-popup-actions">
            <Link href={SURVEY_PATH} className="survey-popup-cta" onClick={handleTake}>
              Take the Survey
            </Link>

            <button type="button" className="survey-popup-later" onClick={handleClose}>
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
