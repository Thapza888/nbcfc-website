'use client';

// PledgeSection — the public face of the new-building campaign pledge.
//
// Three parts:
//   1. Heading + project copy + (optional) hero image
//   2. PledgeBarometer pair (pledged | received)
//   3. Sticky Pledge CTA on mobile, in-flow button on desktop, opens <PledgeForm />
//
// On mount the section fetches /api/pledge/public to render the up-to-date
// totals. The barometers internally animate from 0 → target. After a pledge
// submission, the totals prop is replaced and the barometers re-animate.

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import PledgeBarometer from './PledgeBarometer';
import { DEFAULT_GOAL_CENTS, formatRand } from '../../lib/pledge/format';
import styles from './PledgeSection.module.css';

const PledgeForm = dynamic(() => import('./PledgeForm'), { ssr: false, loading: () => null });

type Totals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
};

type Copy = {
  heading?: string;
  body?: string;
  heroImageUrl?: string | null;
};

const ZERO: Totals = { pledgedCents: 0, receivedCents: 0, goalCents: DEFAULT_GOAL_CENTS, pledgeCount: 0, receivedUpdatedAt: null };

type Props = {
  copy?: Copy;
  initial?: Totals;
};

export default function PledgeSection({ copy, initial }: Props) {
  const [totals, setTotals] = useState<Totals>(initial || ZERO);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/pledge/public', { cache: 'no-store' });
      // A non-OK response is not a totals payload. The 503 error body carries
      // zeros and `pledgedCents` is still a number, so the old guard accepted
      // it and silently repainted the campaign as "R0 of R0, 0%" — a worse
      // lie than holding the last good figures.
      if (!res.ok) return;
      const data = await res.json().catch(() => null) as Partial<Totals> | null;
      if (!data || typeof data.pledgedCents !== 'number') return;
      setTotals({
        pledgedCents: data.pledgedCents,
        receivedCents: data.receivedCents ?? 0,
        // Never adopt a zero or missing goal — that collapses the rail and
        // reads as "no goal set". Fall back to the real figure.
        goalCents:
          typeof data.goalCents === 'number' && data.goalCents > 0
            ? data.goalCents
            : DEFAULT_GOAL_CENTS,
        pledgeCount: data.pledgeCount ?? 0,
        receivedUpdatedAt: data.receivedUpdatedAt ?? null,
      });
    } catch {
      /* keep current totals */
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Live climb. Most pledges arrive from phones during the service, and the
  // whole point of the barometer is watching it move. Without this the number
  // a visitor sees is frozen at their first page load.
  //
  // Two guards keep it cheap and honest:
  //   • only polls while the section is on screen (IntersectionObserver,
  //     200px root margin so it is warm before scrolling into view);
  //   • only polls while the tab is visible, and refreshes once immediately
  //     on return — a backgrounded phone must not wake the origin every 30s.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const INTERVAL_MS = 30_000;
    let timer: number | null = null;
    let onScreen = false;

    const tick = () => {
      if (onScreen && document.visibilityState === 'visible') refresh();
    };
    const startTimer = () => {
      if (timer == null) timer = window.setInterval(tick, INTERVAL_MS);
    };
    const stopTimer = () => {
      if (timer != null) { window.clearInterval(timer); timer = null; }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((e) => e.isIntersecting);
        if (onScreen) { refresh(); startTimer(); } else stopTimer();
      },
      { rootMargin: '200px' }
    );

    const onVisibility = () => {
      if (document.visibilityState === 'visible') tick();
    };

    observer.observe(el);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      stopTimer();
    };
  }, [refresh]);

  const heading = copy?.heading?.trim() || 'Pledge towards the new NBCFC campus';
  const body = copy?.body?.trim() ||
    'A pledge is a commitment of intent, not a payment. Promise what you plan to give — the barometer below tracks every pledge the NBCFC family has made. We update "Received to date" when finance confirms new deposits.';
  const heroSrc = copy?.heroImageUrl || null;

  const openModal = () => { lastFocusRef.current = document.activeElement as HTMLElement | null; setOpen(true); };
  const closeModal = () => {
    setOpen(false);
    // Return the keyboard user to whatever opened the dialog — never drop them
    // at the top of the document.
    lastFocusRef.current?.focus?.();
    lastFocusRef.current = null;
  };

  // Dialog mechanics a keyboard or screen-reader user is entitled to:
  // focus moves in on open, Escape closes, Tab cycles inside, focus goes back
  // to the trigger on close. Without the trap, Tab walks out of an
  // `aria-modal` dialog into content the user cannot see.
  useEffect(() => {
    if (!open) return;
    const modal = modalRef.current;
    if (!modal) return;

    const focusables = () =>
      Array.from(
        modal.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !modal.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    // Focus the close button: the first thing a screen reader should offer is
    // the way out, and it avoids announcing the whole form unprompted.
    modal.querySelector<HTMLElement>(`.${styles.modalClose}`)?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);


  return (
    <section id="pledge" ref={sectionRef} className={styles.section} aria-labelledby="pledge-heading">
      <div className={styles.container}>
        {heroSrc && (
          <div className={styles.hero}>
            <Image
              src={heroSrc}
              alt="Architectural rendering of the new NBCFC campus"
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              priority={false}
            />
          </div>
        )}

        <header className={styles.header}>
          <span className={styles.eyebrow}>New Building Project</span>
          <h2 id="pledge-heading" className={styles.heading}>{heading}</h2>
          <p className={styles.body}>{body}</p>
        </header>

        <div className={styles.barometers} aria-busy={busy}>
          <PledgeBarometer variant="pledged" totals={totals} />
          <PledgeBarometer variant="received" totals={totals} />
        </div>

        <div className={styles.ctaRow}>
          <button type="button" className={styles.cta} onClick={openModal} aria-haspopup="dialog">
            Pledge
            <span className={styles.ctaArrow} aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Sticky CTA on mobile */}
      <div className={styles.stickyBar}>
        <div className={styles.stickyInner}>
          <span className={styles.stickyLabel}>
            <span className={styles.stickyAmount}>{formatRand(totals.pledgedCents)}</span>
            <span className={styles.stickyMeta}>pledged of {formatRand(totals.goalCents)}</span>
          </span>
          <button type="button" className={styles.stickyCta} onClick={openModal}>Pledge</button>
        </div>
      </div>

      {open && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pledge-modal-title"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div className={styles.modal} ref={modalRef} tabIndex={-1}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={closeModal}
              aria-label="Close pledge form"
            >
              ×
            </button>
            <header className={styles.modalHead}>
              <span className={styles.modalEyebrow}>Make a pledge</span>
              <h3 id="pledge-modal-title" className={styles.modalTitle}>Become part of the new campus story</h3>
              <p className={styles.modalSub}>Tell us what you intend to give — we&rsquo;ll follow up with monthly statements and a final receipt. The barometer updates with every pledge.</p>
            </header>
            <PledgeForm onTotals={(t) => setTotals(t)} />
          </div>
        </div>
      )}
    </section>
  );
}