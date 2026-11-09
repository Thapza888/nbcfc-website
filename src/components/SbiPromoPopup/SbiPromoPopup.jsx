"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import { useIsClient } from '../../hooks/useIsClient';
import './SbiPromoPopup.css';

const SBI_POPUP_IMAGE = '/sbi-popup-oct-2026.jpg';

/**
 * Shown once, ever — one impression per visitor, then permanently silent.
 * The first visit that reaches this popup gets the offer and stamps the marker;
 * no later visit shows it again. Before this it was once per calendar day, and
 * before that a week, and before that it re-opened three seconds into every
 * reload. Daily still reads as "again and again" to anyone who visits often.
 * One impression per visitor is the rule now.
 *
 * The marker is set when the popup *appears*, not when it is closed. A visitor
 * who reloads without dismissing has still been asked once; asking again on the
 * next reload would be the same bug in a new coat.
 */
const SEEN_STORAGE_KEY = 'nbcfc:sbi-promo:seen';
const LEGACY_DISMISS_KEY = 'nbcfc:sbi-promo:dismissed';

function wasSeen() {
  try {
    // Any stored value counts — the key may still hold an old day string
    // ("2026-11-09") from the previous rule, and that visitor is already done.
    if (window.localStorage.getItem(SEEN_STORAGE_KEY)) return true;

    // Carry-over: anyone who dismissed under the old day/week rule is done too.
    // Stamp the marker so the legacy key is never consulted again.
    if (window.localStorage.getItem(LEGACY_DISMISS_KEY)) {
      window.localStorage.setItem(SEEN_STORAGE_KEY, '1');
      return true;
    }
    return false;
  } catch {
    // Private mode / storage disabled: show the promo, it simply will not persist.
    return false;
  }
}

function rememberSeen() {
  try {
    window.localStorage.setItem(SEEN_STORAGE_KEY, '1');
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
    if (wasSeen()) return;

    const t = setTimeout(() => {
      rememberSeen();
      setVisible(true);
    }, delay);
    return () => clearTimeout(t);
  }, [delay, isClient]);

  const handleDismiss = useCallback(() => {
    setVisible(false);
    rememberSeen();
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
