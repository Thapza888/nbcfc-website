'use client';

// /pledge — the campaign page.
//
// Four sections, in the owner's order:
//   1. Hero, on the shared inner-page shell (src/styles/page-hero.css)
//   2. One framed triptych — three photographed panels with a name, an amount
//      and the church's reason — and the campaign total beneath them
//   3. The full campaign instrument — received against the goal
//   4. Giving rails: SnapScan, PayFast, bank transfer, under one reference
//
// The campaign is one thing and the page says so: one block of amounts, one
// barometer, one form, and no question asking the giver to pick a part. The
// three figures are what the money buys, not three separate appeals. The
// barometer reports what finance has confirmed, so it moves as gifts land.
//
// Why the form sits inside section 2 rather than on its own: a visitor who has
// just read what the money builds is the visitor most likely to pledge, and a
// call to action that lands them 600px below a barometer has spent the intent
// it was given.
//
// Every figure on this page comes from `lib/pledge/campaign.ts` or from the
// database. Nothing is typed twice, and nothing is invented to make a bar look
// better than it is.

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { formatRand } from '../../lib/pledge/format';
import {
  CAMPAIGN_PROJECTS,
  CAMPAIGN_REFERENCE,
  CAMPAIGN_REFERENCE_EXAMPLE,
  CAMPAIGN_REFERENCE_FORMAT,
  CAMPAIGN_TOTAL_CENTS,
} from '../../lib/pledge/campaign';
import PledgeConsole from '../../components/Pledge/PledgeConsole';
import './PledgePage.css';

// The form carries the whole three-field-plus-consent bundle and only matters
// once someone has scrolled to it. Lazy-loading it keeps its chunk out of the
// first load, which is the only budget this route has to protect.
const PledgeForm = dynamic(() => import('../../components/Pledge/PledgeForm'), {
  ssr: false,
  loading: () => null,
});

/**
 * The hero is a surface, not a photograph — see `.pledge-hero__bg` in
 * PledgePage.css. It costs no image bytes and nothing to preload.
 */

/** Giving rails. Public merchant identifiers, not credentials. */
const SNAPSCAN_URL = 'https://pos.snapscan.io/qr/PXMP4148';
const SNAPSCAN_LOGO = 'https://pos.snapscan.io/images/qr/titlebar_logo.png';
const PAYFAST_RECEIVER = '10092253';
const PAYFAST_RETURN_URL = 'https://nbcfc.co.za/giving/return';
const PAYFAST_CANCEL_URL = 'https://nbcfc.co.za/giving/cancel';
const PAYFAST_NOTIFY_URL = 'https://www.nbcfc.co.za/api/payfast/notify';

/** The bank account the gift lands in. Reference differs per campaign. */
const BANK = {
  bank: 'FNB',
  accountName: 'NBCFC',
  accountNumber: '62844306747',
  branchCode: '250655',
};

type Totals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
  byProject: Record<string, number>;
  unallocatedCents: number;
};

const ZERO: Totals = {
  pledgedCents: 0,
  receivedCents: 0,
  goalCents: CAMPAIGN_TOTAL_CENTS,
  pledgeCount: 0,
  receivedUpdatedAt: null,
  byProject: {},
  unallocatedCents: 0,
};

type Props = {
  initial?: Totals | null;
};

export default function PledgePage({ initial }: Props) {
  const [totals, setTotals] = useState<Totals>(initial ?? ZERO);
  const [busy, setBusy] = useState(!initial);
  const [copied, setCopied] = useState<string | null>(null);
  const copyTimer = useRef<number | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/pledge/public', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json().catch(() => null)) as Partial<Totals> | null;
      if (!data || typeof data.pledgedCents !== 'number') return;
      setTotals({
        pledgedCents: data.pledgedCents,
        receivedCents: data.receivedCents ?? 0,
        goalCents: CAMPAIGN_TOTAL_CENTS,
        pledgeCount: data.pledgeCount ?? 0,
        receivedUpdatedAt: data.receivedUpdatedAt ?? null,
        byProject: data.byProject ?? {},
        unallocatedCents: data.unallocatedCents ?? 0,
      });
    } catch {
      /* keep the figures already on screen */
    } finally {
      setBusy(false);
    }
  }, []);

  // Refresh on arrival, then every 30s while the tab is actually visible. The
  // whole page is the campaign, so there is no off-screen band to exclude; the
  // visibility check is enough to keep a backgrounded phone quiet.
  useEffect(() => {
    refresh();
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') refresh();
    }, 30_000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [refresh]);

  useEffect(() => {
    return () => {
      if (copyTimer.current != null) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      if (copyTimer.current != null) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(null), 1600);
    } catch {
      /* Clipboard denied (insecure context, or the user refused). The value is
         on screen in full and selectable; nothing to apologise for. */
    }
  };

  // The console is the campaign's own instrument and takes the campaign's own
  // total, not the database's default goal, so this page and the scope band
  // above it cannot disagree about what 100% means.
  const consoleTotals = { ...totals, goalCents: CAMPAIGN_TOTAL_CENTS };

  return (
    <div className="pledge-page">
      {/* ═══ 1. HERO ═══ */}
      <section className="pledge-hero page-hero" aria-labelledby="pledge-hero-title">
        <div className="pledge-hero__bg page-hero__bg" aria-hidden="true" />
        <div className="pledge-hero__overlay page-hero__overlay" aria-hidden="true" />
        <div className="pledge-hero__content page-hero__content">
          <div className="page-hero__text">
            <h1 id="pledge-hero-title" className="page-hero__title">
              What are you building your legacy around?
            </h1>
            <p className="page-hero__subtitle">
              When all of us are gone, there will be another generation preaching the gospel
              in this area. They will thank us for the sacrifices we made.
            </p>
          </div>
          <div className="pledge-hero__actions page-hero__cta">
            <a href="#pledge-form" className="pledge-btn pledge-btn--primary">
              Make a pledge
            </a>
            <a href="#pledge-giving" className="pledge-btn pledge-btn--ghost">
              Giving options
            </a>
          </div>
        </div>
      </section>

      <div className="pledge-main">
        {/* ═══ 2. WHAT IT BUILDS — one block ═══ */}
        <section id="pledge-projects" className="pledge-section" aria-labelledby="pledge-projects-title">
          <header className="pledge-section__head">
            <h2 id="pledge-projects-title" className="pledge-section__title">
              What your pledge builds
            </h2>
            <p className="pledge-section__intro">
              One campaign, three projects. However you give, it all counts towards the same
              goal.
            </p>
          </header>

          <div className="pledge-build">
            <ul className="pledge-panels">
              {CAMPAIGN_PROJECTS.map((project) => (
                <li key={project.id} className="pledge-panel">
                  <div className="pledge-panel__media">
                    <picture>
                      {/* Desktop is a square, so three sit side by side as one
                          photographic strip. Phones get a 16:10 crop of the
                          same photograph: three squares stacked would take a
                          screen and a half before a single figure was read.

                          Every crop ships twice — WebP first, JPEG second. A
                          browser that can decode WebP takes the smaller file;
                          one that cannot skips the `type="image/webp"` source
                          and lands on the JPEG beside it. With WebP alone the
                          panel is an empty box on iOS 13 and below, Opera Mini
                          and old Android WebViews, which is a blank photograph
                          for a real share of the congregation. The second
                          source carries no `type` on purpose: the absence is
                          what selects it. */}
                      <source
                        media="(min-width: 768px)"
                        type="image/webp"
                        srcSet={`/images/${project.photo.base}-square-400.webp 400w, /images/${project.photo.base}-square-800.webp 800w`}
                        sizes="(min-width: 768px) 33vw, 100vw"
                      />
                      <source
                        media="(min-width: 768px)"
                        srcSet={`/images/${project.photo.base}-square-400.jpg 400w, /images/${project.photo.base}-square-800.jpg 800w`}
                        sizes="(min-width: 768px) 33vw, 100vw"
                      />
                      <source
                        type="image/webp"
                        srcSet={`/images/${project.photo.base}-wide-400.webp 400w, /images/${project.photo.base}-wide-800.webp 800w`}
                        sizes="100vw"
                      />
                      <img
                        src={`/images/${project.photo.base}-wide-800.jpg`}
                        srcSet={`/images/${project.photo.base}-wide-400.jpg 400w, /images/${project.photo.base}-wide-800.jpg 800w`}
                        sizes="100vw"
                        alt={project.photo.alt}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <div className="pledge-panel__body">
                    <h3 className="pledge-panel__name">{project.name}</h3>
                    <p className="pledge-panel__amount">{formatRand(project.targetCents)}</p>
                    {project.why && <p className="pledge-panel__why">{project.why}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="pledge-build__total">
              <p className="pledge-build__total-label">Campaign total</p>
              <p className="pledge-build__total-amount">{formatRand(CAMPAIGN_TOTAL_CENTS)}</p>
            </div>
          </div>

          {/* ═══ 2b. THE FORM ═══ */}
          <div id="pledge-form" className="pledge-form-band">
            <header className="pledge-form-band__head">
              <h3 className="pledge-form-band__title">Make a pledge</h3>
              <p className="pledge-form-band__intro">
                Tell us what you intend to give. We follow up with monthly statements and a
                final receipt.
              </p>
            </header>
            <PledgeForm
              onTotals={(t) =>
                setTotals((prev) => ({
                  ...prev,
                  pledgedCents: t.pledgedCents,
                  receivedCents: t.receivedCents,
                  goalCents: CAMPAIGN_TOTAL_CENTS,
                  pledgeCount: t.pledgeCount,
                  receivedUpdatedAt: t.receivedUpdatedAt,
                }))
              }
            />
          </div>
        </section>

        {/* ═══ 3. THE CAMPAIGN INSTRUMENT ═══ */}
        <section id="pledge-progress" className="pledge-section" aria-labelledby="pledge-progress-title">
          <header className="pledge-section__head">
            <h2 id="pledge-progress-title" className="pledge-section__title">
              The campaign so far
            </h2>
            <p className="pledge-section__intro">
              Received is what finance has confirmed, measured against the full target of{' '}
              {formatRand(CAMPAIGN_TOTAL_CENTS)}.
            </p>
          </header>

          <PledgeConsole totals={consoleTotals} busy={busy} />

        </section>

        {/* ═══ 4. WAYS TO GIVE ═══ */}
        <section id="pledge-giving" className="pledge-section pledge-giving" aria-label="Ways to give">
          <p className="pledge-section__intro pledge-giving__lede">
            A pledge is a promise you make. The money moves when you send it. However you choose
            to give, put your name in front of{' '}
            <strong className="pledge-section__reference">{CAMPAIGN_REFERENCE}</strong>, with the
            plus sign, so the office knows the gift is for the building fund.
          </p>

          <div className="pledge-rails">
            {/* SnapScan */}
            <div className="pledge-rail">
              {/* The mark below already carries the word "SnapScan". Printing the
                  heading as well showed the name twice. The heading stays for
                  structure and screen readers; the mark is the visual masthead. */}
              <h3 className="visually-hidden">SnapScan</h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SNAPSCAN_LOGO}
                alt=""
                className="pledge-rail__logo"
                width="120"
                height="40"
                loading="lazy"
                decoding="async"
              />
              <p className="pledge-rail__text">Scan the code or tap to give. It takes seconds.</p>
              <a
                href={SNAPSCAN_URL}
                className="pledge-rail__btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Give with SnapScan, opens in a new tab"
              >
                Give with SnapScan
              </a>
            </div>

            {/* PayFast */}
            <div className="pledge-rail">
              {/* Same as SnapScan: the mark names the method, so the heading is
                  read but not printed. */}
              <h3 className="visually-hidden">PayFast</h3>
              {/* next/image, unlike the SnapScan mark below: this one is on
                  Cloudinary, so the site's loader can serve a webp derivative.
                  The source is 2768×730 — 50 KB to paint 130×34 before. */}
              <Image
                src="https://res.cloudinary.com/drto6ifro/image/upload/v1785835017/pngfind.com-secure-checkout-png-2248166_g6u6hh.png"
                alt=""
                width={130}
                height={40}
                loading="lazy"
                className="pledge-rail__logo pledge-rail__logo--payfast"
              />
              <p className="pledge-rail__text">Pay by card. Enter the amount and you&rsquo;re done.</p>
              <form
                name="PayFastPayNowForm"
                action="https://payment.payfast.io/eng/process"
                method="post"
                className="pledge-rail__payfast"
              >
                <input required type="hidden" name="cmd" value="_paynow" />
                <input required type="hidden" name="receiver" pattern="[0-9]" value={PAYFAST_RECEIVER} />
                <input type="hidden" name="return_url" value={PAYFAST_RETURN_URL} />
                <input type="hidden" name="cancel_url" value={PAYFAST_CANCEL_URL} />
                <input type="hidden" name="notify_url" value={PAYFAST_NOTIFY_URL} />
                <input
                  required
                  type="hidden"
                  name="item_name"
                  maxLength={255}
                  value={`NBCFC ${CAMPAIGN_REFERENCE}`}
                />
                <label className="pledge-rail__amount-label" htmlFor="pledge-payfast-amount">
                  Amount (ZAR)
                </label>
                <div className="pledge-rail__amount-row">
                  <input
                    required
                    id="pledge-payfast-amount"
                    type="number"
                    step=".01"
                    name="amount"
                    min="5.00"
                    placeholder="50.00"
                    defaultValue="50"
                    className="pledge-rail__amount-input"
                  />
                  <button type="submit" className="pledge-rail__btn">
                    Give with PayFast
                  </button>
                </div>
              </form>
            </div>

            {/* Bank transfer */}
            <div className="pledge-rail pledge-rail--bank">
              <h3 className="pledge-rail__title">Bank transfer</h3>
              <p className="pledge-rail__text">
                Pay straight from your bank. Copy the reference below into your payment.
              </p>
              <dl className="pledge-bank">
                {[
                  { key: 'bank', term: 'Bank', value: BANK.bank },
                  { key: 'accountName', term: 'Account name', value: BANK.accountName },
                  { key: 'accountNumber', term: 'Account number', value: BANK.accountNumber },
                  { key: 'branchCode', term: 'Branch code', value: BANK.branchCode },
                  { key: 'reference', term: 'Reference', value: CAMPAIGN_REFERENCE_FORMAT },
                ].map(({ key, term, value }) => (
                  <div className="pledge-bank__row" key={key}>
                    <dt className="pledge-bank__term">{term}</dt>
                    <dd className="pledge-bank__value">
                      <span className="pledge-bank__text">{value}</span>
                      <button
                        type="button"
                        className="pledge-bank__copy"
                        onClick={() => copy(value, key)}
                        aria-label={`Copy ${term}`}
                      >
                        {copied === key ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <rect x="9" y="9" width="13" height="13" rx="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </svg>
                        )}
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="pledge-bank__note" role="status" aria-live="polite">
                {copied
                  ? 'Copied to clipboard.'
                  : `Your name, a plus sign, then ${CAMPAIGN_REFERENCE}. For example, ${CAMPAIGN_REFERENCE_EXAMPLE}.`}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
