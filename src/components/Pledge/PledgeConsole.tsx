'use client';

// PledgeConsole — the campaign's single measuring instrument.
//
// One figure, one rail: "Received" is what finance has confirmed, measured
// against the campaign goal. The campaign's other measure, "Pledged", was
// removed on the owner's instruction (5 Dec 2026) — the page now reports only
// money actually received, so there is nothing to compare and one rail is the
// whole instrument.
//
// The rail is the goal line. A fill never leaves its track: a campaign past goal
// says so in words ("112% — over target", in the warning token) rather than
// drawing a bar that escapes. DESIGN.md §1, §4.
//
// The figure the rail encodes is also present as text above it, so the rail is
// decoration and carries `aria-hidden`.

import React, { useEffect, useRef, useState } from 'react';
import { formatRand, percentage, percentageLabel } from '../../lib/pledge/format';
import styles from './PledgeConsole.module.css';

type Totals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
};

type Props = {
  totals: Totals;
  busy?: boolean;
};

const DURATION_MS = 900;

function fmtDate(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' });
}

/**
 * "3.4% of goal" — or the honest overshoot sentence on its own, because
 * "112% — over target of goal" is not a sentence. Never says "100%" for 87%.
 */
function pctCaption(cents: number, goalCents: number): { text: string; over: boolean } {
  const { overTarget } = percentage(cents, goalCents);
  const label = percentageLabel(cents, goalCents);
  return { text: overTarget ? label : `${label} of goal`, over: overTarget };
}

/**
 * Eases a 0–1 fraction on mount and whenever `target` actually changes — never
 * on a poll that returned the same number, because `target` is the dependency.
 *
 * `prefers-reduced-motion: reduce` snaps straight to the final width. The tween
 * is driven here rather than in CSS, so this is the only layer that needs the
 * guard: there is no CSS transition left to cancel.
 */
function useDrawnFraction(target: number): number {
  const [drawn, setDrawn] = useState(0);
  const drawnRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    drawnRef.current = drawn;
  }, [drawn]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const animateTo = (to: number) => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      if (mq.matches) {
        drawnRef.current = to;
        setDrawn(to);
        return;
      }
      const from = drawnRef.current;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION_MS);
        const eased = 1 - Math.pow(1 - t, 3); // cubic-out
        const value = from + (to - from) * eased;
        drawnRef.current = value;
        setDrawn(value);
        rafRef.current = t < 1 ? requestAnimationFrame(tick) : null;
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    animateTo(target);

    const onPrefChange = () => animateTo(target);
    mq.addEventListener?.('change', onPrefChange);
    return () => {
      mq.removeEventListener?.('change', onPrefChange);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [target]);

  return drawn;
}

export default function PledgeConsole({ totals, busy = false }: Props) {
  const goalLabel = formatRand(totals.goalCents);
  const receivedLabel = formatRand(totals.receivedCents);

  const receivedPct = percentage(totals.receivedCents, totals.goalCents);
  const receivedCaption = pctCaption(totals.receivedCents, totals.goalCents);

  const receivedDrawn = useDrawnFraction(receivedPct.pct);

  const width = (fraction: number) => `${Math.max(0, Math.min(1, fraction)) * 100}%`;

  return (
    <div
      className={styles.console}
      role="status"
      aria-busy={busy}
      aria-label={`Received to date ${receivedLabel}, ${receivedCaption.text}. Goal ${goalLabel}.`}
    >
      <div className={styles.figures}>
        <div className={styles.cell}>
          <span className={styles.cellLabel}>Received</span>
          <span className={styles.cellValue}>{receivedLabel}</span>
          <span className={`${styles.cellPct}${receivedCaption.over ? ` ${styles.overTarget}` : ''}`}>
            {receivedCaption.text}
          </span>
        </div>
      </div>

      <div className={styles.scale}>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Received</span>
          <div className={styles.rail} aria-hidden="true">
            <div className={`${styles.fill} ${styles.fillReceived}`} style={{ width: width(receivedDrawn) }} />
          </div>
        </div>
        {/* The goal is the only thing this line has to say. A leading "R0"
            labels a starting point nobody needs read to them — the rail already
            begins at the track's left edge, where zero obviously is — and it sat
            under the label column like a stray figure. Removed on the owner's
            instruction, 29 Nov 2026. */}
        <div className={styles.axis} aria-hidden="true">
          <span>Goal {goalLabel}</span>
        </div>
      </div>

      <div className={styles.foot}>
        <span className={styles.meta}>
          Received last updated{' '}
          <time dateTime={totals.receivedUpdatedAt ?? undefined}>{fmtDate(totals.receivedUpdatedAt)}</time>
        </span>
      </div>
    </div>
  );
}
