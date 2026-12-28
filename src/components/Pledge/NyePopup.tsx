'use client';

// NYE26 sign-up pop-up — mounted on the homepage route only (src/app/page.tsx).
//
// Same timing and behaviour as the Vision 27 pop-up it replaces for now:
//   • on every visit — no "seen" flag, no cookie, no storage of any kind
//   • it waits. 8 seconds, or a scroll past 60% of the first screen, whichever
//     comes first. It never competes with the hero for the first paint.
//   • Escape closes, the backdrop closes, the close button closes
//   • Tab is trapped inside the panel while open, and returns to the element
//     that had focus when it closes
//   • the poster is not requested until the dialog opens — zero bytes for
//     visitors who never see it
//
// Mobile-first: the phone layout is a bottom sheet with the poster at full
// width and the action beneath it; the desktop layout is a centred card with
// the poster on the left and the copy on the right.

import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './NyePopup.module.css';

const DELAY_MS = 8000;

const SIGNUP_URL =
  'https://forms.cloud.microsoft/pages/responsepage.aspx?id=qwciFJArS0uKbHgkJ4xjR58RQVtWu3pIqmseB_gsX51UOVBSNlI3VEEzN0laUVdERlpYN1BKQlhLNy4u&route=shorturl';

export default function NyePopup() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const firedRef = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  // Arm the trigger.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const fire = () => {
      if (firedRef.current) return;
      firedRef.current = true;
      restoreRef.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };

    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.6) fire();
    };

    const timer = window.setTimeout(fire, DELAY_MS);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // While open: lock the page, focus the panel, trap Tab, honour Escape,
  // and hand focus back on close.
  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    panel?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      restoreRef.current?.focus?.();
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={panelRef}
        className={styles.panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="nye-popup-title"
        aria-describedby="nye-popup-text"
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={close}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className={styles.media}>
          <img
            src="/images/nye26-popup.webp"
            alt="NYE26 — New Beginnings Christian Family Church New Year's Eve, 6PM and 8:30PM, 31 December 2026."
            width={480}
            height={600}
            decoding="async"
          />
        </div>

        <div className={styles.body}>
          <p className={styles.eyebrow}>New Year&rsquo;s Eve</p>
          <h2 id="nye-popup-title" className={styles.title}>
            Join us for NYE26
          </h2>
          <p id="nye-popup-text" className={styles.text}>
            31 December 2026 &middot; 6PM &amp; 8:30PM. Sign up so we can save you
            a seat.
          </p>

          <div className={styles.actions}>
            <a
              href={SIGNUP_URL}
              className={styles.cta}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              Sign up for NYE26
            </a>
            <button type="button" className={styles.dismiss} onClick={close}>
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
