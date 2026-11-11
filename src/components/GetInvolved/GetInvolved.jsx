'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './GetInvolved.css';

// Memoized Card Component for better performance
const ProgramCard = memo(function ProgramCard({
  imageUrl,
  title,
  description,
  href,
  alt,
  label,
  ageGroup,
}) {
  return (
    <article className="get-involved__card">
      <div className="get-involved__card-media">
        {/* `sizes` only does anything if the loader is allowed to size the URL.
            cloudinary-loader.js passes through any src that already carries a
            transform segment (its line: "Already has transformation segment —
            keep as-is"), so hard-coding `f_auto,q_auto,w_1200` in imageUrl
            disabled responsive sizing entirely and shipped a 1200px-wide original
            (165 KB) into a ~206px slot. The URLs above now carry no transforms,
            so the loader emits f_auto,c_limit,w_<computed>,q_80,dpr_auto. */}
        <Image
          src={imageUrl}
          alt={alt}
          className="get-involved__card-image"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="lazy"
        />
        <div className="get-involved__card-overlay" aria-hidden="true" />
        {(label || ageGroup) && (
          <div className="get-involved__card-badges">
            {label && <span className="get-involved__card-label">{label}</span>}
            {ageGroup && <span className="get-involved__card-age">{ageGroup}</span>}
          </div>
        )}
      </div>

      <div className="get-involved__card-body">
        <h3 className="get-involved__card-title">{title}</h3>
        <p className="get-involved__card-description">{description}</p>
        <Link href={href} className="get-involved__card-link">
          Learn more
          {/* The visible label stays short; the hidden suffix gives the link a
              unique accessible name so a screen-reader link list and a crawler
              do not see two identical "Learn more" targets. */}
          <span className="visually-hidden"> about {title}</span>
        </Link>
      </div>
    </article>
  );
});

// Memoized Social Button Component
const SocialButton = memo(function SocialButton({ href, className, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`social-btn ${className}`}
    >
      {children}
    </a>
  );
});

function GetInvolved() {
  return (
    <section className="get-involved" aria-labelledby="get-involved-title">
      <div className="get-involved__container container">
        <div className="get-involved__intro">
          <span className="get-involved__eyebrow">
            Kids &amp; Youth
          </span>
          <h2 id="get-involved-title" className="get-involved__title">
            Growing the next generation in faith and purpose.
          </h2>
          <p className="get-involved__subtitle">
            Children and young people need somewhere to belong, encounter God,
            build real friendships, and grow into all He has called them to be.
          </p>
        </div>

        <div className="get-involved__cards">
          <ProgramCard
            imageUrl="https://res.cloudinary.com/dzqygyvhx/image/upload/v1756124306/1E6A9198_dpbrnd.webp"
            alt="NBCFC Kids ministry"
            title="NBCFC Kids"
            description="Discover programs designed to nurture and grow every member of your family, starting with our children's ministry."
            href="/kids"
          />
          <ProgramCard
            imageUrl="https://res.cloudinary.com/dzqygyvhx/image/upload/v1773232878/518306714_1117486480404083_228670603915786544_n_fvmkgp.jpg"
            alt="418 Youth ministry"
            title="418 Youth"
            description="418 Youth gives young people room to discover their purpose."
            href="/youth"
          />
        </div>

        <div className="get-involved__cta">
          <div className="get-involved__cta-main">
            <div className="get-involved__cta-copy">
              <span className="get-involved__cta-eyebrow">
                Stay Connected
              </span>
              <h3 className="get-involved__cta-title">Stay close to what God is doing at NBCFC.</h3>
              <p>Follow along for updates, messages, moments from church life, and the next steps available for your family.</p>
            </div>

            <div className="social-media">
              <SocialButton
                href="https://www.instagram.com/Nbcfc/"
                className="instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="social-icon">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                Instagram
              </SocialButton>
              <SocialButton
                href="https://www.facebook.com/nbcfccitychurch"
                className="facebook"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="social-icon">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
                Facebook
              </SocialButton>
              <SocialButton
                href="https://www.youtube.com/@NBCFConline"
                className="youtube"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="social-icon">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.16 1 12 1 12s0 3.84.46 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.84 23 12 23 12s0-3.84-.46-5.58z"></path>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
                </svg>
                YouTube
              </SocialButton>
            </div>
          </div>

          <div className="get-involved__stay-connected">
            <div className="get-involved__stay-connected-copy">
              <h4>Need help getting connected?</h4>
              <p>Our team would love to help you find the right next step for you or your family.</p>
            </div>
            <div className="get-involved__stay-connected-actions">
              <Link href="/contact#contact-details" className="get-involved__primary-link">
                Contact Our Team
              </Link>
              <Link href="/nbcfc-cares#share-your-story" className="get-involved__secondary-link">
                Share Your Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetInvolved;
