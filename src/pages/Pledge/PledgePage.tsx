'use client';

// /pledge — the campaign page.
//
// Four sections, in the owner's order:
//   1. Hero, on the shared inner-page shell (src/styles/page-hero.css)
//   2. The project cards — a short name, a target, live figures — and the
//      pledge form directly beneath them
//   3. The full campaign instrument — pledged and received on one scale
//   4. Giving rails: SnapScan, PayFast, bank transfer, under one reference
//
// Why the form sits inside section 2 rather than on its own: a visitor who has
// just read a card's target is the visitor most likely to pledge to it, and a
// card's call to action that lands them 600px below a barometer has spent the
// intent it was given. The link sets the form's selected project on the way
// down, so the choice they made on the card is still the choice in the form.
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
  CAMPAIGN_TOTAL_CENTS,
  UNALLOCATED_CENTS,
  type CampaignProject,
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
 * The hero photograph — the church's own signage, supplied 26 November 2026.
 *
 * It is a portrait frame (1638x2048) and the hero shell is a landscape band on
 * desktop and a tall frame on a phone. One crop cannot serve both: cropped to a
 * 16:9 band, the vertical N-B-C-F-C runs out of the top and bottom of the frame
 * and the only thing the photograph says is lost. So the browser is given two
 * crops and picks by width:
 *
 *   wide  1.78:1, from y 200 to 1120 of the master — N, B and C at full scale,
 *         F cut by the frame edge. The deliberate edge crop is what makes it
 *         read as art direction rather than as a sign that did not fit.
 *   tall  3:4, the whole sign, for every frame narrower than 1024.
 *
 * Widths are the file's real pixel widths — never a requested number that the
 * file does not contain. The master is 1638px wide, so 1638 is the ceiling for
 * the wide crop; there is no 2x file beyond it, and the photograph is soft at
 * the edges by nature, so upscaling would buy nothing and cost bytes.
 */
const HERO_WIDE_SET = [960, 1280, 1638]
  .map((w) => `/images/pledge-hero-wide-${w}.webp ${w}w`)
  .join(', ');
const HERO_TALL_SET = [480, 720, 900, 1200]
  .map((w) => `/images/pledge-hero-tall-${w}.webp ${w}w`)
  .join(', ');
const HERO_WIDE_SRC = '/images/pledge-hero-wide-1280.webp';
const HERO_TALL_SRC = '/images/pledge-hero-tall-720.webp';
/** Only reached by a browser with no WebP support. */
const HERO_FALLBACK = '/images/pledge-hero-tall-720.jpg';
/** The breakpoint where the shell stops being a tall frame and becomes a band. */
const HERO_WIDE_MEDIA = '(min-width: 1024px)';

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

/** Cents → a 0–1 fraction that never leaves its rail. */
function fraction(part: number, whole: number): number {
  if (!whole || whole <= 0) return 0;
  return Math.max(0, Math.min(1, part / whole));
}

export default function PledgePage({ initial }: Props) {
  const [totals, setTotals] = useState<Totals>(initial ?? ZERO);
  const [busy, setBusy] = useState(!initial);
  const [selected, setSelected] = useState<CampaignProject['id']>(CAMPAIGN_PROJECTS[0].id);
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

  const pledgedFor = (p: CampaignProject) => totals.byProject[p.id] ?? 0;

  // The console is the campaign's own instrument and takes the campaign's own
  // total, not the database's default goal, so this page and the scope band
  // above it cannot disagree about what 100% means.
  const consoleTotals = { ...totals, goalCents: CAMPAIGN_TOTAL_CENTS };

  return (
    <div className="pledge-page">
      {/* The hero image is the page's largest paint, and without this the
          browser does not discover it until it has parsed past the header and
          the whole hero's markup. React lifts a preload link into <head>, so the
          download starts alongside the stylesheet instead of behind it.
          Two preloads, each scoped to the media query its crop serves, so the
          browser fetches the crop it will actually render and not both. Same
          srcset and same `sizes` as the <picture> below: a preload that
          disagrees with the element is a second download, not a saving. */}
      <link
        rel="preload"
        as="image"
        type="image/webp"
        href={HERO_WIDE_SRC}
        imageSrcSet={HERO_WIDE_SET}
        imageSizes="100vw"
        media={HERO_WIDE_MEDIA}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        type="image/webp"
        href={HERO_TALL_SRC}
        imageSrcSet={HERO_TALL_SET}
        imageSizes="100vw"
        media={`(max-width: 1023.98px)`}
        fetchPriority="high"
      />
      {/* ═══ 1. HERO ═══ */}
      <section className="pledge-hero page-hero" aria-labelledby="pledge-hero-title">
        <div className="pledge-hero__bg page-hero__bg" aria-hidden="true">
          {/* A plain <img> rather than next/image: this site's custom loader
              only rewrites Cloudinary URLs, so next/image would pass the same
              file through at every descriptor, and `picture` is what art
              direction needs anyway. Empty alt because the sign is decorative
              here — the heading already names the church. */}
          <picture>
            <source
              media={HERO_WIDE_MEDIA}
              type="image/webp"
              srcSet={HERO_WIDE_SET}
              sizes="100vw"
            />
            <source type="image/webp" srcSet={HERO_TALL_SET} sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HERO_FALLBACK}
              alt=""
              width={1200}
              height={1600}
              className="pledge-hero__img"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <div className="pledge-hero__overlay page-hero__overlay" aria-hidden="true" />
        <div className="pledge-hero__content page-hero__content">
          <div className="page-hero__text">
            <h1 id="pledge-hero-title" className="page-hero__title">
              What are you building your legacy around?
            </h1>
            <p className="page-hero__subtitle">
              When all of us are gone, there will be another generation preaching the gospel
              in this area — and they will thank us for the sacrifices we made.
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
        {/* ═══ 2. THE PROJECTS ═══ */}
        <section id="pledge-projects" className="pledge-section" aria-labelledby="pledge-projects-title">
          <header className="pledge-section__head">
            <h2 id="pledge-projects-title" className="pledge-section__title">
              What your pledge builds
            </h2>
            <p className="pledge-section__intro">
              Each project carries its own target. A pledge is counted against the project it
              names, and the figures below move as pledges arrive.
            </p>
          </header>

          <ul className="pledge-cards">
            {CAMPAIGN_PROJECTS.map((project) => {
              const pledged = pledgedFor(project);
              const remaining = Math.max(0, project.targetCents - pledged);
              const pct = fraction(pledged, project.targetCents);
              return (
                <li key={project.id} className="pledge-card">
                  <div className="pledge-card__head">
                    <h3 className="pledge-card__name">{project.name}</h3>
                  </div>

                  <p className="pledge-card__label">Target</p>
                  <p className="pledge-card__target">{formatRand(project.targetCents)}</p>

                  <div
                    className="pledge-card__rail"
                    role="img"
                    aria-label={`${Math.round(pct * 100)}% of this project's target is pledged`}
                  >
                    <span
                      className="pledge-card__fill"
                      style={{ width: `${pct * 100}%` }}
                    />
                  </div>

                  <dl className="pledge-card__figures">
                    <div className="pledge-card__figure">
                      <dt>Pledged</dt>
                      <dd>{formatRand(pledged)}</dd>
                    </div>
                    <div className="pledge-card__figure">
                      <dt>Still needed</dt>
                      <dd className="pledge-card__figure--accent">{formatRand(remaining)}</dd>
                    </div>
                  </dl>

                  {/* The church's own reason for the project, in the church's
                      words, and last on the card so the targets and the pairs
                      of figures stay on one line across the row. A
                      card whose reason is longer should not push its own number
                      down out of line with its neighbours. */}
                  {project.why && <p className="pledge-card__why">{project.why}</p>}

                  <a
                    href="#pledge-form"
                    className="pledge-card__cta"
                    onClick={() => setSelected(project.id)}
                  >
                    Pledge to this project
                    {/* Three identical link names on one page are three
                        indistinguishable entries in a screen reader's links
                        list, where the surrounding card is not announced. The
                        visible words stay exactly as written; the project name
                        is appended for assistive technology only, which keeps
                        the accessible name a superset of the visible one. */}
                    <span className="visually-hidden">, {project.name}</span>
                    <span className="pledge-card__cta-arrow" aria-hidden="true">→</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* ═══ 2b. THE FORM ═══ */}
          <div id="pledge-form" className="pledge-form-band">
            <header className="pledge-form-band__head">
              <h3 className="pledge-form-band__title">Make a pledge</h3>
              <p className="pledge-form-band__intro">
                Choose the project, then tell us what you intend to give. We follow up with
                monthly statements and a final receipt.
              </p>
            </header>
            <PledgeForm
              projects={CAMPAIGN_PROJECTS}
              project={selected}
              onProjectChange={(id) => setSelected(id as CampaignProject['id'])}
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
              Pledged is what the church family has promised. Received is what finance has
              confirmed. Both are measured against the full target of{' '}
              {formatRand(CAMPAIGN_TOTAL_CENTS)}.
            </p>
          </header>

          <PledgeConsole totals={consoleTotals} busy={busy} />

          {/* How the total divides. Three targets plus the part of the total
              that has not been assigned to a project yet — printed, because a
              segmented bar that stops short of its own stated total is a
              question the reader has already asked. */}
          <div className="pledge-scope">
            <p className="pledge-scope__caption">
              How the {formatRand(CAMPAIGN_TOTAL_CENTS)} divides
            </p>
            <div className="pledge-scope__bar" aria-hidden="true">
              {CAMPAIGN_PROJECTS.map((p, i) => (
                <span
                  key={p.id}
                  className={`pledge-scope__segment pledge-scope__segment--${i + 1}`}
                  style={{ flexGrow: p.targetCents }}
                />
              ))}
              {UNALLOCATED_CENTS > 0 && (
                <span
                  className="pledge-scope__segment pledge-scope__segment--rest"
                  style={{ flexGrow: UNALLOCATED_CENTS }}
                />
              )}
            </div>
            <ul className="pledge-scope__legend">
              {CAMPAIGN_PROJECTS.map((p, i) => (
                <li key={p.id} className="pledge-scope__item">
                  <span
                    className={`pledge-scope__swatch pledge-scope__segment--${i + 1}`}
                    aria-hidden="true"
                  />
                  <span className="pledge-scope__name">{p.name}</span>
                  <span className="pledge-scope__figure">{formatRand(p.targetCents)}</span>
                </li>
              ))}
              {UNALLOCATED_CENTS > 0 && (
                <li className="pledge-scope__item">
                  <span
                    className="pledge-scope__swatch pledge-scope__segment--rest"
                    aria-hidden="true"
                  />
                  <span className="pledge-scope__name">Not yet assigned to a project</span>
                  <span className="pledge-scope__figure">{formatRand(UNALLOCATED_CENTS)}</span>
                </li>
              )}
            </ul>
          </div>
        </section>

        {/* ═══ 4. GIVING ═══ */}
        <section id="pledge-giving" className="pledge-section" aria-labelledby="pledge-giving-title">
          <header className="pledge-section__head">
            <h2 id="pledge-giving-title" className="pledge-section__title">
              Give today
            </h2>
            <p className="pledge-section__intro">
              A pledge records what you intend to give. A gift moves it. Use the reference{' '}
              <strong className="pledge-section__reference">{CAMPAIGN_REFERENCE}</strong> on every
              transfer so the office can allocate it to this campaign.
            </p>
          </header>

          <div className="pledge-rails">
            {/* SnapScan */}
            <div className="pledge-rail">
              <h3 className="pledge-rail__title">SnapScan</h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SNAPSCAN_LOGO}
                alt="SnapScan"
                className="pledge-rail__logo"
                width="120"
                height="40"
                loading="lazy"
                decoding="async"
              />
              <p className="pledge-rail__text">Scan or tap to give in seconds.</p>
              <a
                href={SNAPSCAN_URL}
                className="pledge-rail__btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Give with SnapScan — opens in a new tab"
              >
                Give with SnapScan
              </a>
            </div>

            {/* PayFast */}
            <div className="pledge-rail">
              <h3 className="pledge-rail__title">PayFast</h3>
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
              <p className="pledge-rail__text">Card payment. Enter the amount and continue.</p>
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
                Direct EFT. The reference is what tells the office this gift belongs to the
                building campaign.
              </p>
              <dl className="pledge-bank">
                {[
                  { key: 'bank', term: 'Bank', value: BANK.bank },
                  { key: 'accountName', term: 'Account name', value: BANK.accountName },
                  { key: 'accountNumber', term: 'Account number', value: BANK.accountNumber },
                  { key: 'branchCode', term: 'Branch code', value: BANK.branchCode },
                  { key: 'reference', term: 'Reference', value: CAMPAIGN_REFERENCE },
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
                {copied ? 'Copied to clipboard.' : 'Use the reference exactly as written.'}
              </p>
            </div>
          </div>

          <p className="pledge-section__footnote">
            A pledge is a commitment of intent. A gift is a payment. Both are welcome, and neither
            replaces the other.
          </p>
        </section>
      </div>
    </div>
  );
}
