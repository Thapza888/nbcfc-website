"use client";

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import './SurveyPopup.css';

export default function SurveyPopup({ delay = 5000 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const handleClose = useCallback(() => setVisible(false), []);
  const handleTake = useCallback(() => setVisible(false), []);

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
    <div className="survey-popup-overlay" role="dialog" aria-modal="true" aria-label="Series survey invitation">
      <div className="survey-popup">
        <button className="survey-popup-close" onClick={handleClose} aria-label="Close survey invitation">×</button>
        <div className="survey-popup-content">
          <h3 className="survey-popup-title">Share your feedback — Series survey</h3>
          <p className="survey-popup-desc">Help us improve future sermon series. The survey takes about 2 minutes and your responses are anonymous.</p>

          <div className="survey-popup-actions">
            <Link href="/SeriesDiscussionsSurvey" className="survey-popup-cta" onClick={handleTake}>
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
