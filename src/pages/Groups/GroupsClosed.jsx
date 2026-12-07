import React from 'react';
import Link from 'next/link';
import './GroupsClosed.css';

/**
 * Small Groups — closed notice.
 *
 * Small groups closed after Quarter 4 (23 November 2026). The former landing
 * page (`./Groups.jsx`) still exists and still serves /groups, but
 * /small-groups no longer renders it: this holds the place with one honest
 * message and two ways to keep moving. Copy is the owner-approved
 * "warm & simple" wording.
 *
 * Deliberately a server component — no state, no motion — so the route ships
 * as static HTML and adds no client JavaScript. The only interactive elements
 * are two <Link>s, which carry a designed :focus-visible in the stylesheet.
 */
export default function GroupsClosed() {
  return (
    <section className="sg-closed" aria-labelledby="sg-closed-title">
      <div className="sg-closed__inner container">
        <p className="sg-closed__eyebrow">Small Groups</p>

        <h1 id="sg-closed-title" className="sg-closed__title">
          Small Groups is taking a break
        </h1>

        <p className="sg-closed__lede">
          Our small-group season has wrapped up for now. Thank you for being part of it.
          We’ll announce the next launch right here and on Church Center. You’re always
          welcome at our Sunday services in the meantime.
        </p>

        <div className="sg-closed__actions">
          <Link href="/next-steps" className="sg-closed__btn sg-closed__btn--solid">
            Explore Next Steps
          </Link>
          <Link href="/visit" className="sg-closed__btn sg-closed__btn--ghost">
            Plan Your Visit
          </Link>
        </div>
      </div>
    </section>
  );
}
