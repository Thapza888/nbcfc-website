'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useIsClient } from '../../hooks/useIsClient';
import './WeekOfPrayerPopup.css';

/**
 * Week of Prayer homepage promo popup.
 * On click it navigates the user straight to the Week of Prayer section
 * on the Resources page (/#resources#week-of-prayer) and closes itself.
 */
const WOP_POPUP = {
  title: 'Week of Prayer',
  subtitle: '14–19 September',
  description:
    'Join us for a dedicated week of prayer. Morning Prayer on Zoom every weekday, Wednesday evening Prayer Rally, and Men\u2019s Prayer & Breakfast on Saturday.',
  image: '/wop-banner.png',
  href: '/resources#week-of-prayer',
  cta: 'See the Schedule',
};

/** Master switch — set to true to show the popup on the homepage. */
const POPUP_ENABLED = true;

export default function WeekOfPrayerPopup({ delay = 2500 }) {
  const isClient = useIsClient();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isClient) return;
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay, isClient]);

  const handleClose = useCallback(() => setVisible(false), []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, handleClose]);

  if (!POPUP_ENABLED || !isClient || !visible) return null;

  return (
    <div
      className="wop-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={WOP_POPUP.title}
      onClick={handleClose}
    >
      <div
        className="wop-popup"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="wop-popup-close"
          onClick={handleClose}
          aria-label="Close Week of Prayer popup"
        >
          ×
        </button>

        <div className="wop-popup-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={WOP_POPUP.image}
            alt="Week of Prayer banner"
            className="wop-popup-image"
            loading="eager"
          />
          <span className="wop-popup-badge">This Week</span>
        </div>

        <div className="wop-popup-body">
          <span className="wop-popup-subtitle">{WOP_POPUP.subtitle}</span>
          <h3 className="wop-popup-title">{WOP_POPUP.title}</h3>
          <p className="wop-popup-desc">{WOP_POPUP.description}</p>

          <div className="wop-popup-actions">
            <Link
              href={WOP_POPUP.href}
              className="wop-popup-cta"
              onClick={handleClose}
            >
              {WOP_POPUP.cta}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="wop-popup-cta-arrow"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
