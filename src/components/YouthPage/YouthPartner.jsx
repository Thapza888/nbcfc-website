'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { Copy, Check, MapPin, Clock, Instagram, Youtube, MessageCircle } from 'lucide-react';
import { BANKING, SOCIAL_LINKS } from './constants';

function SocialIcon({ type }) {
  if (type === 'instagram') return <Instagram aria-hidden="true" />;
  if (type === 'youtube') return <Youtube aria-hidden="true" />;
  return <MessageCircle aria-hidden="true" />;
}

export default function YouthPartner({ onCopyAccount }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BANKING.accountNumber);
    } catch {
      const el = document.createElement('textarea');
      el.value = BANKING.accountNumber;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    onCopyAccount?.();
    window.setTimeout(() => setCopied(false), 3000);
  }, [onCopyAccount]);

  return (
    <section id="give" className="youth-418__section youth-418__section--alt">
      <div className="youth-418__inner youth-418__partner-grid">
        <div className="reveal-up">
          <h2 className="youth-418__title-lg">Partner With Us</h2>
          <p className="youth-418__lead" style={{ margin: '1rem 0 2rem' }}>
            Your generosity helps us reach more young people. Use the banking details below for 418 Youth giving.
          </p>

          <div className="youth-418__bank-card">
            <h3>Banking Details</h3>
            <p className="youth-418__bank-ref">
              Reference: <strong>{BANKING.reference}</strong>
            </p>

            <dl>
              <div className="youth-418__bank-row">
                <dt className="youth-418__bank-label">Account Name</dt>
                <dd className="youth-418__bank-value">{BANKING.accountName}</dd>
              </div>
              <div className="youth-418__bank-row">
                <dt className="youth-418__bank-label">Bank</dt>
                <dd className="youth-418__bank-value">{BANKING.bank}</dd>
              </div>
              <div className="youth-418__bank-row youth-418__bank-row--flex">
                <dt className="youth-418__bank-label">Account Number</dt>
                {/*
                  The Copy button lives inside the <dd>: a <div> child of <dl>
                  may contain only dt/dd (plus script-supporting elements), so a
                  button sitting alongside them broke the definition list. <dd>
                  takes flow content, so this is valid and keeps the layout.
                */}
                <dd className="youth-418__bank-value youth-418__bank-value--lg youth-418__bank-account">
                  <span>{BANKING.accountNumber}</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="youth-418__btn youth-418__btn--copy"
                    aria-live="polite"
                  >
                    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </dd>
              </div>
              <div className="youth-418__bank-row">
                <dt className="youth-418__bank-label">Branch Code</dt>
                <dd className="youth-418__bank-value">{BANKING.branchCode}</dd>
              </div>
            </dl>
            <Link href="/giving" className="youth-418__link" style={{ display: 'inline-block', marginTop: '1.5rem' }}>
              Give online →
            </Link>
          </div>
        </div>

        <div id="location" className="reveal-up" style={{ transitionDelay: '200ms' }}>
          <h2 className="youth-418__title-lg">Find Us Here</h2>
          <p className="youth-418__lead" style={{ margin: '1rem 0 2rem' }}>
            Join us in person every Friday. No sign-up required — just show up.
          </p>

          <div className="youth-418__location-rows">
            <div className="youth-418__location-item">
              <div className="youth-418__location-icon">
                <MapPin aria-hidden="true" />
              </div>
              <div>
                <h3 className="youth-418__title-md">NBCFC</h3>
                <p className="youth-418__lead" style={{ marginTop: '0.35rem' }}>
                  5 Huckleberry Road, Freeway Park.
                  <br />
                  Boksburg, South Africa 1459.
                </p>
                <Link href="/visit" className="youth-418__link" style={{ display: 'inline-block', marginTop: '0.5rem' }}>
                  Get directions
                </Link>
              </div>
            </div>

            <div className="youth-418__location-item">
              <div className="youth-418__location-icon youth-418__location-icon--outline">
                <Clock aria-hidden="true" />
              </div>
              <div>
                <h3 className="youth-418__title-md">Service Time</h3>
                <p className="youth-418__lead" style={{ marginTop: '0.35rem' }}>
                  Fridays at 7:00 PM
                </p>
                <p className="youth-418__season-inline">
                  Closed for the festive season after Friday 11 December — back in the new year.
                </p>
              </div>
            </div>
          </div>

          <div className="youth-418__connect" id="connect">
            <h3>Connect With Us</h3>
            <p>Follow 418 Youth and NBCFC online.</p>
            <div className="youth-418__socials">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="youth-418__social-btn"
                  aria-label={label}
                >
                  <SocialIcon type={icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
