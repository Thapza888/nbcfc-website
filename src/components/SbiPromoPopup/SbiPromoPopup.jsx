"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import { useIsClient } from '../../hooks/useIsClient';
import './SbiPromoPopup.css';

const SBI_POPUP_IMAGE = '/sbi-popup-oct-2026.jpg';

/**
 * Shown at most once per calendar day.
 * Before this a dismissal silenced it for a week, and before that it re-opened
 * three seconds into every reload — which reads as a broken modal, not a
 * promotion. Once a day is the rule now: the first visit of the day gets the
 * offer, the rest of the day is quiet, and tomorrow starts clean.
 *
 * The day is stamped when the popup *appears*, not when it is closed. A visitor
 * who reloads without dismissing has still been asked once; asking again on the
 * next reload would be the same bug in a new coat.
 */
const SEEN_STORAGE_KEY = 'nbcfc:sbi-promo:seen';
const LEGACY_DISMISS_KEY = 'nbcfc:sbi-promo:dismissed';

/** Local calendar day, not UTC — "today" is the visitor's today. */
function localDayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function wasSeenToday() {
  try {
    const today = localDayKey();
    if (window.localStorage.getItem(SEEN_STORAGE_KEY) === today) return true;

    // Carry-over: a dismissal stamped under the old seven-day rule still counts
    // if it landed today, so nobody is re-asked minutes after closing the popup.
    const legacy = window.localStorage.getItem(LEGACY_DISMISS_KEY);
    if (legacy) {
      const legacyDate = new Date(legacy);
      if (!Number.isNaN(legacyDate.getTime()) && localDayKey(legacyDate) === today) {
        window.localStorage.setItem(SEEN_STORAGE_KEY, today);
        return true;
      }
    }
    return false;
  } catch {
    // Private mode / storage disabled: show the promo, it simply will not persist.
    return false;
  }
}

function rememberSeenToday() {
  try {
    window.localStorage.setItem(SEEN_STORAGE_KEY, localDayKey());
  } catch {
    /* no-op — nothing to persist to */
  }
}

export default function SbiPromoPopup({ delay = 3000 }) {
  const isClient = useIsClient();
  const [visible, setVisible] = useState(false);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!isClient) return;
    if (wasSeenToday()) return;

    const t = setTimeout(() => {
      rememberSeenToday();
      setVisible(true);
    }, delay);
    return () => clearTimeout(t);
  }, [delay, isClient]);

  const handleDismiss = useCallback(() => {
    setVisible(false);
    rememberSeenToday();
  }, []);

  // The dialog takes focus while it is open and hands it back on close, so a
  // keyboard user is never left tabbing through the page behind the overlay.
  useEffect(() => {
    if (!visible) return;

    lastFocusedRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') handleDismiss();
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      const previous = lastFocusedRef.current;
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, [visible, handleDismiss]);

  if (!isClient || !visible) return null;

  return (
    <div
      className="sbi-promo-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sbi-promo-popup-title"
    >
      <div className="sbi-promo-popup">
        <button
          ref={closeButtonRef}
          type="button"
          className="sbi-promo-popup-close"
          onClick={handleDismiss}
          aria-label="Close promo"
        >
          ×
        </button>
        <div className="sbi-promo-popup-content">
          <div className="sbi-promo-popup-image-container">
            <Image
              src={SBI_POPUP_IMAGE}
              alt={eventFlyerAlt('Supernatural Bible Institute', 'Applications are open for the Supernatural Bible Institute at NBCFC.')}
              width={800}
              height={914}
              unoptimized
              className="sbi-promo-popup-image"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>
          <div className="sbi-promo-popup-body">
            <h3 id="sbi-promo-popup-title" className="sbi-promo-popup-title">Supernatural Bible Institute</h3>
            <p className="sbi-promo-popup-desc">
              Applications are open for the Supernatural Bible Institute at NBCFC. Start your journey today.
            </p>
            <div className="sbi-promo-popup-actions">
              <Link href="/supernatural-bible-institute" className="sbi-promo-popup-cta" onClick={handleDismiss}>
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
