"use client";

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { X, ClipboardList, ArrowRight } from 'lucide-react';
import './SurveyBanner.css';

export default function SurveyBanner() {
  const [visible, setVisible] = useState(true);

  const handleDismiss = useCallback(() => {
    setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div className="survey-banner">
      <div className="survey-banner__container">
        <div className="survey-banner__content">
          <div className="survey-banner__icon-wrapper">
            <ClipboardList className="survey-banner__icon" size={20} />
          </div>
          <div className="survey-banner__text-container">
            <span className="survey-banner__title">Help us improve!</span>
            <Link href="/Beyond-survey" className="survey-banner__link-group">
              <span className="survey-banner__link-text">Take the Beyond Conference Survey</span>
              <ArrowRight className="survey-banner__arrow" size={16} />
            </Link>
          </div>
        </div>
        <button 
          className="survey-banner__close" 
          onClick={handleDismiss}
          aria-label="Dismiss survey banner"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
