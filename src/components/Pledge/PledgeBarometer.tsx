'use client';

// PledgeBarometer
//
// A self-contained horizontal rail with a fill that animates to its target
// width on mount and on prop changes. Two variants:
//
//   • "pledged"  — fill `--nbcfc-primary`
//   • "received" — fill `--nbcfc-secondary`
//
// Width is clamped to [0, 1.1] so 110% reads visually as "over target" without
// breaking layout. The actual percentage label is un-clamped.
//
// Reduced motion is honoured at the CSS layer — `prefers-reduced-motion:
// reduce` short-circuits the fill animation to 0ms. The number itself still
// animates via tabulation; opt-out is granular and intentional.

import React, { useEffect, useState, useRef } from 'react';
import styles from './PledgeBarometer.module.css';

type Totals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
};

type Variant = 'pledged' | 'received';

type Props = {
  variant: Variant;
  totals: Totals;
};

function rand(cents: number) {
  const rands = Math.floor((cents ?? 0) / 100);
  return 'R' + rands.toLocaleString('en-ZA');
}

function fmtDate(iso: string | null) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' });
}

function pct(numCents: number, goalCents: number) {
  if (!goalCents || goalCents <= 0) return 0;
  return Math.max(0, Math.min(1.1, numCents / goalCents));
}

function pctLabel(numCents: number, goalCents: number) {
  if (!goalCents || goalCents <= 0) return '0%';
  const p = (numCents / goalCents) * 100;
  if (p >= 100) return `${p.toFixed(0)}% — over target`;
  if (p <= 0) return '0%';
  return `${p.toFixed(1).replace(/\.0$/, '')}%`;
}

export default function PledgeBarometer({ variant, totals }: Props) {
  const isPledged = variant === 'pledged';
  const amount = isPledged ? totals.pledgedCents : totals.receivedCents;
  const labelAmount = isPledged ? rand(totals.pledgedCents) : rand(totals.receivedCents);
  const goalText = rand(totals.goalCents);
  const target = pct(amount, totals.goalCents);
  const [drawn, setDrawn] = useState(0);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const trigger = () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      if (reducedMotionRef.current) {
        setDrawn(target);
        return;
      }
      const start = performance.now();
      const duration = 900;
      const from = drawn;
      const to = target;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDrawn(from + (to - from) * eased);
        if (t < 1) rafRef.current = requestAnimationFrame(tick);
        else rafRef.current = null;
      };
      rafRef.current = requestAnimationFrame(tick);
    };
    trigger();
    const onChange = () => { reducedMotionRef.current = mq.matches; trigger(); };
    mq.addEventListener?.('change', onChange);
    return () => {
      mq.removeEventListener?.('change', onChange);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const fillPct = Math.max(0, Math.min(1.1, drawn)) * 100;
  const overTarget = amount > totals.goalCents && totals.goalCents > 0;

  return (
    <div
      className={`${styles.barometer} ${isPledged ? styles.pledged : styles.received}`}
      role="status"
      aria-label={`${isPledged ? 'Total pledged' : 'Received to date'}: ${labelAmount} of ${goalText}, ${pctLabel(amount, totals.goalCents)}`}
    >
      <div className={styles.head}>
        <span className={styles.label}>{isPledged ? 'Pledged' : 'Received'}</span>
        <span className={styles.amount}>
          <span className={styles.amountValue}>{labelAmount}</span>
          <span className={styles.amountGoal}>of {goalText}</span>
        </span>
      </div>

      <div className={styles.rail} aria-hidden="true">
        <div className={styles.fill} style={{ width: `${fillPct}%` }}>
          {overTarget && <span className={styles.overMarker} />}
        </div>
        <span className={styles.centermark} style={{ left: '100%' }} />
      </div>

      <div className={styles.foot}>
        <span className={styles.percentage}>{pctLabel(amount, totals.goalCents)}</span>
        {isPledged ? (
          <span className={styles.meta}>
            {totals.pledgeCount} {totals.pledgeCount === 1 ? 'pledge' : 'pledges'}
          </span>
        ) : (
          <span className={styles.meta}>
            Last updated: <time dateTime={totals.receivedUpdatedAt ?? undefined}>{fmtDate(totals.receivedUpdatedAt)}</time>
          </span>
        )}
      </div>
    </div>
  );
}
