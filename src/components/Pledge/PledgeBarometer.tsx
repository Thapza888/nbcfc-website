'use client';

// PledgeBarometer — one horizontal rail, one number, one honest percentage.
//
// Two variants, distinguished by fill token only:
//   • "pledged"  — automatic, `--nbcfc-primary`
//   • "received" — manual, `--nbcfc-secondary`
//
// The rail maps 0 → goal. The fill is capped at the end of the rail, so an
// over-target campaign is expressed in the label ("112% — over target", in the
// warning token) rather than by a bar escaping its track. DESIGN.md §1.
//
// Motion: the fill eases 900ms cubic-out on mount and whenever the target
// actually changes — never on a poll that returned the same number, because
// `target` is the effect dependency. `prefers-reduced-motion: reduce` snaps
// straight to the final width, at both the CSS and the JS layer.

import React, { useEffect, useRef, useState } from 'react';
import { formatRand, percentage, percentageLabel } from '../../lib/pledge/format';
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

function fmtDate(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function PledgeBarometer({ variant, totals }: Props) {
  const isPledged = variant === 'pledged';
  const amount = isPledged ? totals.pledgedCents : totals.receivedCents;
  const amountLabel = formatRand(amount);
  const goalLabel = formatRand(totals.goalCents);
  const target = percentage(amount, totals.goalCents);
  const pctText = percentageLabel(amount, totals.goalCents);

  const [drawn, setDrawn] = useState(0);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const animateTo = (to: number) => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      if (reducedMotionRef.current) {
        setDrawn(to);
        return;
      }
      const from = drawn;
      const start = performance.now();
      const duration = 900;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDrawn(from + (to - from) * eased);
        rafRef.current = t < 1 ? requestAnimationFrame(tick) : null;
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    reducedMotionRef.current = mq.matches;
    animateTo(target.pct);

    const onPrefChange = () => {
      reducedMotionRef.current = mq.matches;
      animateTo(target.pct);
    };
    mq.addEventListener?.('change', onPrefChange);
    return () => {
      mq.removeEventListener?.('change', onPrefChange);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
    // `drawn` intentionally omitted: it is the animation's own state, and
    // reading it here would restart the tween on every frame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target.pct]);

  const fillPct = Math.max(0, Math.min(1, drawn)) * 100;
  const label = isPledged ? 'Pledged' : 'Received';

  return (
    <div
      className={`${styles.barometer} ${isPledged ? styles.pledged : styles.received}`}
      role="status"
      aria-label={`${label === 'Pledged' ? 'Total pledged' : 'Received to date'}: ${amountLabel} of ${goalLabel}, ${pctText}`}
    >
      <div className={styles.head}>
        <span className={styles.label}>{label}</span>
        <span className={styles.amount}>
          <span className={styles.amountValue}>{amountLabel}</span>
          <span className={styles.amountGoal}>of {goalLabel}</span>
        </span>
      </div>

      <div className={styles.rail}>
        <div className={styles.fill} style={{ width: `${fillPct}%` }} />
      </div>

      <div className={styles.foot}>
        <span className={`${styles.percentage} ${target.overTarget ? styles.overTarget : ''}`}>
          {pctText}
        </span>
        {isPledged ? (
          <span className={styles.meta}>
            {totals.pledgeCount} {totals.pledgeCount === 1 ? 'pledge' : 'pledges'}
          </span>
        ) : (
          <span className={styles.meta}>
            Last updated:{' '}
            <time dateTime={totals.receivedUpdatedAt ?? undefined}>
              {fmtDate(totals.receivedUpdatedAt)}
            </time>
          </span>
        )}
      </div>
    </div>
  );
}
