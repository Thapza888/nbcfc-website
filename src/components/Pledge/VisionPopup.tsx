'use client';

// Vision 27 pop-up — mounted on the homepage route only (src/app/page.tsx).
//
// Why it is not a banner: a banner fights the visitor for the whole scroll. A
// dialog that appears once, is dismissible three ways, and hands the keyboard
// back where it found it costs the visitor nothing but a glance.
//
// The rules it keeps:
//   • once per browser session — sessionStorage, written the moment it opens,
//     so closing it does not invite it back on the next route change
//   • it waits. 8 seconds, or a scroll past 60% of the first screen, whichever
//     comes first. It never competes with the hero for the first paint.
//   • Escape closes, the backdrop closes, the close button closes
//   • Tab is trapped inside the panel while open, and returns to the element
//     that had focus when it closes
//   • the photograph is not requested until the dialog opens — zero bytes for
//     visitors who never see it

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './VisionPopup.module.css';

const SEEN_KEY = 'nbcfc:vision27-popup:seen';
const DELAY_MS = 8000;

export default function VisionPopup() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const firedRef = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  // Arm the trigger.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Private mode can throw on sessionStorage. A pop-up that breaks the page
    // to avoid being annoying once is not a trade worth making, so a failure
    // here simply means it may appear again — never that it throws.
    try {
      if (window.sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* storage unavailable — carry on */
    }

    const fire = () => {
      if (firedRef.current) return;
      firedRef.current = true;
      try {
        window.sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* storage unavailable — carry on */
      }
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
    // Locking the scroll removes the scrollbar, which widens the viewport by
    // its width and makes the page jump sideways underneath. Measure it and
    // pay it back as padding so the layout does not move when the dialog opens.
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    // Focus the panel, not the close button. Focusing a button draws a
    // `:focus-visible` ring even when the visitor never touched a key, and a
    // stray teal outline on arrival reads as a defect. The container carries
    // `tabIndex={-1}`, so screen readers announce the dialog and its title,
    // and the first Tab lands on Close as it should.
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
      // mousedown, not click: a drag that starts inside the panel and ends on
      // the backdrop should not close it.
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
        aria-labelledby="vision-popup-title"
        aria-describedby="vision-popup-text"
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
          {/* The East Rand Campus card's own photograph — the church's NBCFC
              sign, not the architect's render. Same files, same version suffix,
              same two formats as the card: WebP first, JPEG beside it for the
              phones that cannot decode it. Nothing new is shipped for this. */}
          <picture>
            {/* The East Rand Campus card's own photograph, and its square
                crop. The card also ships a 16:10 slice for phones, but that
                slice holds three of the five letters — "NBC" — and beside a
                headline about the campus that reads as a mistake. The square
                holds the whole sign, and a 1:1 frame crops none of it at any
                width. Same files, same version suffix, same formats as the
                card: nothing new ships for this. */}
            <source
              type="image/webp"
              srcSet="/images/pledge-card-east-rand-campus-v2-square-400.webp 400w, /images/pledge-card-east-rand-campus-v2-square-800.webp 800w"
              sizes="(min-width: 900px) 378px, 100vw"
            />
            <img
              src="/images/pledge-card-east-rand-campus-v2-square-800.jpg"
              srcSet="/images/pledge-card-east-rand-campus-v2-square-400.jpg 400w, /images/pledge-card-east-rand-campus-v2-square-800.jpg 800w"
              sizes="(min-width: 900px) 378px, 100vw"
              alt="The church’s NBCFC sign standing vertically on the wall, half in evening sun and half in shade."
              width={800}
              height={800}
              decoding="async"
            />
          </picture>
        </div>

        <div className={styles.body}>
          <p className={styles.eyebrow}>Vision 27</p>
          <h2 id="vision-popup-title" className={styles.title}>
            Help us build the new campus
          </h2>
          <p id="vision-popup-text" className={styles.text}>
            Our goal is R2&nbsp;500&nbsp;000 towards the new NBCFC campus. You can
            pledge any monthly amount over 3, 6 or 12 months.
          </p>

          <div className={styles.actions}>
            <Link href="/pledge" className={styles.cta} onClick={close}>
              Pledge towards Vision 27
            </Link>
            <button type="button" className={styles.dismiss} onClick={close}>
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
