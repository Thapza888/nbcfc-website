"use client";

// New Building Project Page
// Programmer: Thapza

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import './NewBuilding.css';

const NewBuilding = () => {
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`building${isPageReady ? ' building--loaded' : ''}`}>
      <section className="building__hero" aria-label="New Building Project">
        <div className="building__hero-bg">
          <div className="building__hero-overlay" />
        </div>

        <div className="building__hero-content">
          <div className="building__hero-text">
            <span className="building__hero-eyebrow">Our Future</span>
            <h1 className="building__hero-title">New Building Project</h1>
            <p className="building__hero-subtitle">
              We’re building for the next generation. Partner with us to create a lasting home for our church family and community.
            </p>
          </div>
          <div className="building__hero-cta">
            <a className="building__hero-btn building__hero-btn--primary" href="#give">
              Give to the Project
            </a>
          </div>
        </div>
      </section>


      <div className="building__main">
        <section id="vision" className="building__section building__vision" aria-labelledby="building-vision-title">
          <div className="building__container">
            <p className="building__vision-intro">
              The church building project is centered on expanding God’s Kingdom by creating a space where more lives can be transformed. With a vision to win souls, this project is not just about constructing a physical structure but about building a spiritual home where people can encounter God, live in freedom, find purpose, and make a difference. Our goal is to provide a welcoming environment for the community, where the message of Grace and Hope reaches every heart, leading many to a personal relationship with Christ. Together, we are laying the foundation for eternal impact.
            </p>
            <h2 id="building-vision-title" className="building__vision-title">Vision</h2>
            <div className="building__vision-grid" role="list">
              <div className="building__vision-card" role="listitem">
                <div className="building__vision-card-inner">
                  <img
                    src="https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/a190e651-a807-4341-8189-a4e57db41cd1/NBCFC_Renders_33.webp?content-type=image%2Fwebp"
                    alt="Architectural rendering 1 of the new building"
                    className="building__vision-img"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="building__vision-card" role="listitem">
                <div className="building__vision-card-inner">
                  <img
                    src="https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/eb9d703b-0e80-4260-a614-bbbbf9cc8c83/NBCFC_Renders_21.webp?content-type=image%2Fwebp"
                    alt="Architectural rendering 2 of the new building"
                    className="building__vision-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="building__vision-card" role="listitem">
                <div className="building__vision-card-inner">
                  <img
                    src="https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/927d1e07-be98-45cb-9d40-f9c3b9cc175d/NBCFC_Renders_26.webp?content-type=image%2Fwebp"
                    alt="Architectural rendering 3 of the new building"
                    className="building__vision-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="why" className="building__section building__why" aria-labelledby="building-why-title">
          <div className="building__container">
            <h2 id="building-why-title" className="building__section-title">Why We’re Building</h2>
            <p className="building__section-intro">
              The new facility is designed around NBCFC’s vision to help people encounter God, live in freedom, discover purpose, and make a difference.
            </p>
            <ul className="building__why-grid">
              <li className="building__why-card">
                <div className="building__why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <h3 className="building__why-title">Encounter God</h3>
                <p className="building__why-desc">A worship space where more people can encounter God together and experience His presence.</p>
              </li>
              <li className="building__why-card">
                <div className="building__why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                </div>
                <h3 className="building__why-title">Live in Freedom</h3>
                <p className="building__why-desc">Dedicated rooms for counselling, care, and discipleship that help people live in freedom.</p>
              </li>
              <li className="building__why-card">
                <div className="building__why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="7" />
                    <circle cx="12" cy="12" r="2" />
                    <line x1="12" y1="3" x2="12" y2="5" />
                    <line x1="21" y1="12" x2="19" y2="12" />
                    <line x1="12" y1="21" x2="12" y2="19" />
                    <line x1="3" y1="12" x2="5" y2="12" />
                  </svg>
                </div>
                <h3 className="building__why-title">Discover Purpose</h3>
                <p className="building__why-desc">Environments for teaching and training where people can discover their God-given purpose.</p>
              </li>
              <li className="building__why-card">
                <div className="building__why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="building__why-title">Make a Difference</h3>
                <p className="building__why-desc">A ministry base that equips teams to make a difference in our church, city, and beyond.</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="progress" className="building__section building__progress" aria-labelledby="building-progress-title">
          <div className="building__container">
            <h2 id="building-progress-title" className="building__progress-title">Current Progress</h2>
            <div className="building__progress-grid" role="list" aria-label="Construction progress photos">
              <div className="building__progress-card" role="listitem">
                <img
                  src="https://res.cloudinary.com/dzqygyvhx/image/upload/w_600,h_450,c_fill,q_auto,f_auto/v1750944439/1E6A0170_a1fcpp.webp"
                  alt="Construction progress 1"
                  className="building__progress-img"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="building__progress-card" role="listitem">
                <img
                  src="https://res.cloudinary.com/dzqygyvhx/image/upload/w_600,h_450,c_fill,q_auto,f_auto/v1750944437/1E6A0132_rxa4fw.webp"
                  alt="Construction progress 2"
                  className="building__progress-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="building__progress-card" role="listitem">
                <img
                  src="https://res.cloudinary.com/dzqygyvhx/image/upload/w_600,h_450,c_fill,q_auto,f_auto/v1750944437/1E6A0122_mstgox.webp"
                  alt="Construction progress 3"
                  className="building__progress-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="video" className="building__section building__video" aria-labelledby="building-video-title">
          <div className="building__container">
            <h2 id="building-video-title" className="building__section-title">Project Overview</h2>
            <div className="building__video-wrapper">
              <iframe
                width="100%"
                height="600"
                src="https://www.youtube.com/embed/rVxHkgsY9r4"
                title="New Building Project Overview"
                frameBorder="0"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                loading="lazy"
                className="building__video-iframe"
              />
            </div>
          </div>
        </section>

        <section id="give" className="building__section building__cta" aria-labelledby="building-give-title">
          <div className="building__container">
            <h2 id="building-give-title" className="building__section-title">Partner With Us</h2>
            <p className="building__section-intro">
              Every gift brings us closer to our goal. Give toward the New Building Project and leave a legacy for generations.
            </p>
            <div className="building__cta-actions">
              <a className="building__cta-btn building__cta-btn--primary" href="/giving#giving-ways">
                Give Now
              </a>
              <a className="building__cta-btn building__cta-btn--secondary" href="/contact">
                Contact Us
              </a>
            </div>
            <p className="building__payment-note" role="note">
              <strong>Payment Reference:</strong> Name, Surname &amp; Project Legacy
            </p>
          </div>
        </section>

        <section id="quick-links" className="building__section building__quick-links" aria-labelledby="building-quick-title">
          <div className="building__container">
            <h2 id="building-quick-title" className="building__section-title building__quick-title">
              Explore NBCFC
            </h2>
            <nav className="building__quick-nav" aria-label="Explore NBCFC">
              <ul className="building__quick-list">
                <li>
                  <Link className="building__quick-link" href="/giving#giving-ways">
                    Give
                  </Link>
                </li>
                <li>
                  <Link className="building__quick-link" href="/visit">
                    Visit
                  </Link>
                </li>
                <li>
                  <Link className="building__quick-link" href="/contact">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link className="building__quick-link" href="/events">
                    Events
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </section>
      </div>
    </div>
  );
};

export default NewBuilding;
