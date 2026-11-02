"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import { useIsClient } from '../../hooks/useIsClient';
import './SbiPromoPopup.css';

const SBI_POPUP_IMAGE = '/sbi-popup-oct-2026.jpg';

/**
 * A dismissed promo stays dismissed for a week.
 * Before this, every reload re-opened it three seconds in — which reads as a
 * broken modal, not a promotion. One visit, one ask.
 */
const DISMISS_STORAGE_KEY = 'nbcfc:sbi-promo:dismissed';
const DISMISS_DAYS = 7;

function wasDismissedRecently() {
  try {
    const raw = window.localStorage.getItem(DISMISS_STORAGE_KEY);
    if (!raw) return false;
    const dismissedAt = Date.parse(raw);
    if (Number.isNaN(dismissedAt)) return false;
    return Date.now() - dismissedAt < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    // Private mode / storage disabled: show the promo, it simply will not persist.
    return false;
  }
}

function rememberDismissal() {
  try {
    window.localStorage.setItem(DISMISS_STORAGE_KEY, new Date().toISOString());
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
    if (wasDismissedRecently()) return;

    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay, isClient]);

  const handleDismiss = useCallback(() => {
    setVisible(false);
    rememberDismissal();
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
