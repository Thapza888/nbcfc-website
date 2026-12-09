'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import './Locations.css';
import { useAnalytics, trackEvent, AnalyticsEvents } from '../../hooks/useAnalytics';

/*
 * Every fact on this page is already published elsewhere on nbcfc.co.za —
 * the /visit address card and FAQ, the ServiceTimesStrip, and the About FAQ.
 * Nothing here is invented. If a detail is not published somewhere already
 * (accessibility access, transport routes, parking capacity, a second campus),
 * it is deliberately absent rather than guessed.
 */

const LOCATION = {
  name: 'New Beginnings Christian Family Church',
  street: '5 Huckleberry Road',
  suburb: 'Freeway Park',
  city: 'Boksburg',
  postcode: '1459',
  country: 'South Africa',
  /* The coordinates the campus map is centred on. Published because ride-share
     apps accept them directly, which is the fastest way to actually arrive. */
  lat: '-26.2165',
  lng: '28.2301',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=5+Huckleberry+Road+Freeway+Park+Boksburg+South+Africa',
  embedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.432!2d28.2301!3d-26.2165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95131b2a6b3c1b%3A0x0!2s5+Huckleberry+Rd%2C+Freeway+Park%2C+Boksburg%2C+1459!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza',
};

/* The weekly recurrence. `day` is the JS weekday index: 0 = Sunday. Times are
   South African local time.

   `lastOn` is the last Johannesburg calendar date the slot meets. The Friday
   youth night's last 2026 meeting is 11 December; after that date the row is
   still listed — it is the standing Friday — but it stops being offered as
   "Next service" and its mode line says it is closed instead of naming a
   gathering that has finished. */
const SCHEDULE = [
  { day: 0, weekday: 'Sunday', time: '08:30', display: '8:30 AM', mode: 'In person only' },
  { day: 0, weekday: 'Sunday', time: '10:30', display: '10:30 AM', mode: 'In person & online' },
  { day: 0, weekday: 'Sunday', time: '17:00', display: '5:00 PM', mode: 'In person & online' },
  { day: 5, weekday: 'Friday', time: '19:00', display: '7:00 PM', mode: '418 Youth Night', lastOn: '2026-12-11' },
];

const OFFICE = 'Monday to Thursday, 8:00 AM – 4:00 PM';

const APPROACH = [
  {
    n: '01',
    title: 'Arrive',
    body: 'We are at 5 Huckleberry Road, in Freeway Park, Boksburg — postal code 1459.',
  },
  {
    n: '02',
    title: 'Park',
    body: 'Parking is free and on-site. Our Dream Team is in the parking lot and will guide you in.',
  },
  {
    n: '03',
    title: 'Enter',
    body: 'Not sure which way to go? Anyone on the Dream Team will walk you to the main entrance.',
  },
];

/* ── Next service ────────────────────────────────────────────────────
   South Africa is UTC+2 all year round and has never observed daylight
   saving, so a fixed offset is correct here and needs no timezone library.
   The candidates are built from the Johannesburg calendar date, which keeps
   the answer right even for a visitor whose own device is in another zone. */

const SA_TIME_ZONE = 'Africa/Johannesburg';
const SA_UTC_OFFSET_HOURS = 2;

function johannesburgDateParts(now) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: SA_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .formatToParts(now)
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});

  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
  };
}

function findNextService(now) {
  const { year, month, day } = johannesburgDateParts(now);
  const midnightUtc = Date.UTC(year, month - 1, day);
  let best = null;

  /* Eight days covers the full week plus today, so the next slot always
     exists — the longest gap in this schedule is six days. */
  for (let offset = 0; offset <= 8; offset += 1) {
    const dayStart = midnightUtc + offset * 86400000;
    const weekday = new Date(dayStart).getUTCDay();
    /* dayStart is Johannesburg midnight expressed as a UTC instant, so its
       ISO date is the Johannesburg calendar date being tested. */
    const dateKey = new Date(dayStart).toISOString().slice(0, 10);

    for (const slot of SCHEDULE) {
      if (slot.day !== weekday) continue;
      if (slot.lastOn && dateKey > slot.lastOn) continue;

      const [hours, minutes] = slot.time.split(':').map(Number);
      const at = dayStart + (hours - SA_UTC_OFFSET_HOURS) * 3600000 + minutes * 60000;

      if (at > now.getTime() && (!best || at < best.at)) {
        best = { at, slot };
      }
    }
  }

  return best;
}

/* A slot is "over" from the Johannesburg midnight after its last date. That
   keeps the last night itself listed as a real gathering all evening, and
   flips the row the next morning — no invented service length. */
function johannesburgDateKey(now) {
  const { year, month, day } = johannesburgDateParts(now);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function slotHasEnded(slot, now) {
  return Boolean(slot.lastOn) && johannesburgDateKey(now) > slot.lastOn;
}

function relativeLabel(msUntil) {
  if (msUntil <= 60000) return 'starting now';

  const minutes = Math.round(msUntil / 60000);
  if (minutes < 60) return `in ${minutes} minutes`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return `in ${hours} hour${hours === 1 ? '' : 's'}`;

  const days = Math.round(hours / 24);
  return `in ${days} day${days === 1 ? '' : 's'}`;
}

/* ── Page ────────────────────────────────────────────────────────── */

function Locations() {
  useAnalytics('Locations');

  /* Null on the server and on the first client render, so the markup matches
     and hydration is clean. The effect fills it in a tick later. */
  const [next, setNext] = useState(null);
  /* False on the server too, so the schedule row renders as the church wrote
     it until the client clock has been read. */
  const [youthNightClosed, setYouthNightClosed] = useState(false);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const found = findNextService(now);
      setNext(
        found ? { slot: found.slot, relative: relativeLabel(found.at - now.getTime()) } : null
      );
      setYouthNightClosed(SCHEDULE.some((slot) => slotHasEnded(slot, now)));
    };

    tick();
    const timer = setInterval(tick, 60000);
    return () => clearInterval(timer);
  }, []);

  const directions = `${LOCATION.street} ${LOCATION.city}`;

  return (
    <div className="locations">
      {/* ── Where we are ─────────────────────────────────────────── */}
      <section className="locations__hero" aria-labelledby="locations-title">
        <div className="locations__container">
          <p className="locations__eyebrow">NBCFC · {LOCATION.city}</p>

          <h1 className="locations__address" id="locations-title">
            <span className="locations__street">{LOCATION.street}</span>
            <span className="locations__rest">
              {LOCATION.suburb}, {LOCATION.city} {LOCATION.postcode} · {LOCATION.country}
            </span>
          </h1>

          <p className="locations__pin">
            <span className="locations__pin-label">Ride-share pin</span>
            <span className="locations__pin-value">
              {LOCATION.lat}, {LOCATION.lng}
            </span>
          </p>

          <div className="locations__actions">
            <a
              className="locations__btn locations__btn--primary"
              href={LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent(AnalyticsEvents.GET_DIRECTIONS, { destination: directions })}
            >
              Get directions
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path
                  d="M3 8h9M8.5 4l4 4-4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <Link className="locations__btn locations__btn--ghost" href="/visit">
              Plan your visit
            </Link>
          </div>
        </div>
      </section>

      {/* ── The map ──────────────────────────────────────────────── */}
      <section className="locations__map-band" aria-label="Campus map">
        <div className="locations__container">
          <div className="locations__map-frame">
            {/* The Google Maps embed traps keyboard focus — Tab enters and does
                not leave — and paints no focus indicator. It is therefore taken
                out of the tab order rather than left as a keyboard trap. The map
                is a second rendering of an address that is already the page
                headline, and the keyed path to the place is the "Get directions"
                link above, so no functionality is lost by keyboard.
                The title stays, so screen readers still announce the embed. */}
            <iframe
              title={`Map showing ${LOCATION.name} at ${LOCATION.street}, ${LOCATION.suburb}, ${LOCATION.city}`}
              src={LOCATION.embedUrl}
              tabIndex={-1}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="locations__caption">
            <span className="locations__caption-name">{LOCATION.name}</span>
            <span className="locations__caption-addr">
              {LOCATION.street}, {LOCATION.suburb}, {LOCATION.city} {LOCATION.postcode}
            </span>
          </p>
        </div>
      </section>

      {/* ── When we meet ─────────────────────────────────────────── */}
      <section className="locations__times" aria-labelledby="locations-times-title">
        <div className="locations__container locations__times-grid">
          <div className="locations__times-aside">
            <h2 className="locations__h2" id="locations-times-title">
              When we meet
            </h2>

            <p className="locations__next">
              <span className="locations__next-label">Next service</span>
              {next ? (
                <>
                  <span className="locations__next-value">
                    {next.slot.weekday} · {next.slot.display}
                  </span>
                  {/* The qualifier travels with the relative time so the readout
                      never presents the Friday youth night as a Sunday service.
                      This is the shaping state — three lines — and the taller
                      wrapping fallback beside it is what .locations__next
                      reserves for, so the swap cannot move the page. */}
                  <span className="locations__next-rel">
                    {next.slot.mode} · {next.relative}
                  </span>
                </>
              ) : (
                <>
                  <span className="locations__next-value">
                    Sunday · 8:30 AM · 10:30 AM · 5:00 PM
                  </span>
                  <span className="locations__next-rel">All times South African Standard Time.</span>
                </>
              )}
            </p>

            <p className="locations__office">
              The church office is open {OFFICE}.
            </p>
          </div>

          <ul className="locations__schedule">
            {SCHEDULE.map((slot) => {
              const ended = slot.lastOn && youthNightClosed;
              return (
                <li className={`locations__slot${ended ? ' locations__slot--ended' : ''}`} key={`${slot.weekday}-${slot.time}`}>
                  <span className="locations__slot-day">{slot.weekday}</span>
                  <span className="locations__slot-time">{slot.display}</span>
                  <span className="locations__slot-mode">
                    {ended ? 'Closed for the festive season' : slot.mode}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Getting here ─────────────────────────────────────────── */}
      <section className="locations__approach" aria-labelledby="locations-approach-title">
        <div className="locations__container">
          <h2 className="locations__h2" id="locations-approach-title">
            Getting here
          </h2>

          <ol className="locations__route">
            {APPROACH.map((stop) => (
              <li className="locations__stop" key={stop.n}>
                <span className="locations__stop-n" aria-hidden="true">
                  {stop.n}
                </span>
                <h3 className="locations__stop-title">{stop.title}</h3>
                <p className="locations__stop-body">{stop.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── The other way to be here ─────────────────────────────── */}
      <section className="locations__online" aria-labelledby="locations-online-title">
        <div className="locations__container locations__online-grid">
          <div>
            <h2 className="locations__h2" id="locations-online-title">
              Can’t make it in person?
            </h2>
            <p className="locations__online-body">
              Our 10:30 AM and 5:00 PM Sunday services stream live on YouTube and Facebook. No
              sign-up and no account — just press play.
            </p>
          </div>

          <Link className="locations__btn locations__btn--primary" href="/streaming">
            Watch live
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path
                d="M3 8h9M8.5 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Locations;
