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

import React, { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import PledgeBarometer from './PledgeBarometer';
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

const ZERO: Totals = { pledgedCents: 0, receivedCents: 0, goalCents: 200000000, pledgeCount: 0, receivedUpdatedAt: null };

type Props = {
  copy?: Copy;
  initial?: Totals;
};

export default function PledgeSection({ copy, initial }: Props) {
  const [totals, setTotals] = useState<Totals>(initial || ZERO);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/pledge/public', { cache: 'no-store' });
      const data = await res.json().catch(() => null) as Partial<Totals> | null;
      if (data && typeof data.pledgedCents === 'number') {
        setTotals({
          pledgedCents: data.pledgedCents,
          receivedCents: data.receivedCents ?? 0,
          goalCents: data.goalCents ?? zoomGoalFallback(),
          pledgeCount: data.pledgeCount ?? 0,
          receivedUpdatedAt: data.receivedUpdatedAt ?? null,
        });
      }
    } catch {
      /* keep current totals */
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const heading = copy?.heading?.trim() || 'Pledge towards the new NBCFC campus';
  const body = copy?.body?.trim() ||
    'A pledge is a commitment of intent, not a payment. Promise what you plan to give — the barometer below tracks every pledge the NBCFC family has made. We update "Received to date" when finance confirms new deposits.';
  const heroSrc = copy?.heroImageUrl || null;

  const openModal = () => setOpen(true);
  const closeModal = () => setOpen(false);

  return (
    <section id="pledge" className={styles.section} aria-labelledby="pledge-heading">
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
            <span className={styles.stickyAmount}>R{Math.floor((totals.pledgedCents || 0) / 100).toLocaleString('en-ZA')}</span>
            <span className={styles.stickyMeta}>pledged of {`R${Math.floor((totals.goalCents || 0) / 100).toLocaleString('en-ZA')}`}</span>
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
          <div className={styles.modal}>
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

function zoomGoalFallback(): number {
  return 200000000; // R2,000,000 default. Replaced by DB on first read.
}
