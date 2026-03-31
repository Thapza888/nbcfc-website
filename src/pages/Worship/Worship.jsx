"use client";

// NBCFC Worship Page
// Programmer: Thapza

import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import './Worship.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'albums', label: 'Albums' },
  { id: 'listen', label: 'Listen' },
  { id: 'quick-links', label: 'Quick Links' },
];

export default function Worship() {
  const [activeSection, setActiveSection] = useState('about');
  const [showTimeline, setShowTimeline] = useState(false);

  useEffect(() => {
    const updateTimelineVisibility = () => {
      const hero = document.querySelector('.worship__hero');
      if (!hero) return;
      setShowTimeline(hero.getBoundingClientRect().bottom < 0);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', updateTimelineVisibility, { passive: true });
    updateTimelineVisibility();

    return () => {
      window.removeEventListener('scroll', updateTimelineVisibility);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="worship">
      <section className="worship__hero" aria-label="NBCFC Worship">
        <div className="worship__hero-bg">
          <img
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1772951836/636140764_1295172832635446_6599516092585815310_n_vz09r4.jpg"
            alt=""
            className="worship__hero-img"
            decoding="async"
          />
          <div className="worship__hero-overlay" />
        </div>

        <div className="worship__hero-content">
          <div className="worship__hero-text">
            <span className="worship__hero-eyebrow">Music &amp; Praise</span>
            <h1 className="worship__hero-title">NBCFC Worship</h1>
            <p className="worship__hero-subtitle">
              Discover our collection of worship albums and experience God&apos;s presence through music.
            </p>
          </div>

        </div>
      </section>

      <nav
        className={`worship-timeline-nav ${showTimeline ? 'worship-timeline-nav--visible' : ''}`}
        aria-label="Page sections"
      >
        <div className="worship-timeline-nav__track" aria-hidden="true" />
        <ul className="worship-timeline-nav__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="worship-timeline-nav__item">
              <button
                type="button"
                className={`worship-timeline-nav__link ${activeSection === item.id ? 'worship-timeline-nav__link--active' : ''}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={() => scrollToSection(item.id)}
              >
                <span className="worship-timeline-nav__dot" aria-hidden="true" />
                <span className="worship-timeline-nav__label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <main className="worship__main">
        <section id="about" className="worship__section worship__about" aria-labelledby="worship-about-title">
          <div className="worship__container">
            <h2 id="worship-about-title" className="worship__section-title">
              Our Heart for Worship
            </h2>
            <p className="worship__section-intro">
              NBCFC Worship captures the sound of our house—from revival moments like “This Is That Revival”
              and “Everlasting God (Live)” to albums such as “His Presence” and singles like “Face to Face”
              and “Revival Fire Fall.” From Johannesburg, South Africa, serving under Apostle Nicky and Ps
              Lillian van der Westhuizen, our heart is to reveal the glory of God through praise and worship
              with signs, wonders, and miracles.
            </p>

            <ul className="worship__stats" role="list">
              <li className="worship__stat" role="listitem">
                <span className="worship__stat-number">8+</span>
                <span className="worship__stat-label">Releases</span>
              </li>
              <li className="worship__stat" role="listitem">
                <span className="worship__stat-number">3</span>
                <span className="worship__stat-label">Platforms</span>
              </li>
              <li className="worship__stat" role="listitem">
                <span className="worship__stat-number">Live &amp; Studio</span>
                <span className="worship__stat-label">Projects</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="albums" className="worship__section worship__albums" aria-labelledby="worship-albums-title">
          <div className="worship__container">
            <h2 id="worship-albums-title" className="worship__section-title">
              Featured Albums
            </h2>
            <p className="worship__section-intro worship__albums-intro">
              Available now — our latest worship collection.
            </p>

            <ul className="worship__albums-grid" role="list">
              {[
                { title: 'Everlasting God', sub: 'Live • 2025' },
                { title: 'His Presence', sub: 'Album • 2024' },
                { title: 'This Is That Revival', sub: 'Live • 2023' },
              ].map((album) => (
                <li key={album.title} className="worship__album-card" role="listitem">
                  <div className="worship__album-placeholder">
                    <span className="worship__album-title">{album.title}</span>
                    <span className="worship__album-sub">{album.sub}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="worship__albums-cta">
              <a
                href="https://open.spotify.com/album/4ZTIcLBALRwBzLDTyVavSc"
                target="_blank"
                rel="noopener noreferrer"
                className="worship__cta-btn worship__cta-btn--primary"
              >
                Everlasting God on Spotify
              </a>
            </div>

            <div className="worship__more">
              <h3 className="worship__more-title">More by NBCFC Worship</h3>
              <div className="worship__more-row" role="list">
                {[
                  {
                    title: 'Yahweh Will Manifest Himself',
                    sub: 'Single • 2023',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/95/29/08/95290859-89f8-48bf-81ee-a7fbe0210474/859702001330_cover.jpg/316x316bb.webp',
                  },
                  {
                    title: 'This Is That Revival, Vol.2',
                    sub: 'Live from Freeway Park • 2023',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1a/e4/81/1ae48106-c3b7-6941-1fca-be52341f9f74/859770751120_cover.jpg/296x296bb.webp',
                  },
                  {
                    title: 'This Is That Revival',
                    sub: 'Live from Freeway Park • 2023',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7d/d1/7b/7dd17bcc-8a2c-31c8-8cff-0b26e8ce4448/859776908276_cover.jpg/296x296bb.webp',
                  },
                  {
                    title: 'His Presence',
                    sub: 'Album • 2024',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b8/3e/5e/b83e5ecb-be6e-681a-2b91-0eae9861cdbe/859773745201_cover.jpg/296x296bb.webp',
                  },
                  {
                    title: 'Face to Face',
                    sub: 'Single • 2022',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/79/17/94/79179474-a9f0-9cb7-75b3-da71b386d6cc/859785446622_cover.jpg/316x316bb.webp',
                  },
                  {
                    title: 'Revival Fire Fall',
                    sub: 'Single • 2022',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/91/2b/13/912b1332-bfdb-e4fe-a8bf-733b883386cc/859768428027_cover.jpg/296x296bb.webp',
                  },
                  {
                    title: 'Let Heaven Come (Instrumental)',
                    sub: 'EP • 2024',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/75/db/0b/75db0ba5-d889-b470-2fe7-ed87c938d76b/859767796721_cover.jpg/316x316bb.webp',
                  },
                  {
                    title: 'Everlasting God (Live)',
                    sub: 'Album • 2025',
                    src: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/79/17/94/79179474-a9f0-9cb7-75b3-da71b386d6cc/859785446622_cover.jpg/316x316bb.webp',
                  },
                ].map((release) => (
                  <div key={release.title} className="worship__more-card" role="listitem">
                    <div className="worship__more-cover-wrap">
                      <img
                        src={release.src}
                        alt={release.title}
                        className="worship__more-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="worship__more-meta">
                      <span className="worship__more-name">{release.title}</span>
                      <span className="worship__more-sub">{release.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="listen" className="worship__section worship__listen" aria-labelledby="worship-listen-title">
          <div className="worship__listen-bg" aria-hidden="true" />
          <div className="worship__container">
            <h2 id="worship-listen-title" className="worship__section-title worship__listen-title">
              Listen Everywhere
            </h2>
            <p className="worship__section-intro worship__listen-intro">
              Stream <strong>Everlasting God (Live)</strong> and our full catalogue on your favourite platform.
            </p>
            <ul className="worship__platforms" role="list">
              <li className="worship__platform-item" role="listitem">
                <a
                  href="https://music.apple.com/za/album/everlasting-god-live/1802566814"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="worship__platform-btn worship__platform-btn--apple"
                  aria-label="Listen on Apple Music"
                >
                  <span className="worship__platform-icon worship__platform-icon--apple" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                  </span>
                  <span className="worship__platform-name">Apple Music</span>
                </a>
              </li>
              <li className="worship__platform-item" role="listitem">
                <a
                  href="https://open.spotify.com/album/4ZTIcLBALRwBzLDTyVavSc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="worship__platform-btn worship__platform-btn--spotify"
                  aria-label="Listen on Spotify"
                >
                  <span className="worship__platform-icon worship__platform-icon--spotify" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </span>
                  <span className="worship__platform-name">Spotify</span>
                </a>
              </li>
              <li className="worship__platform-item" role="listitem">
                <a
                  href="https://www.youtube.com/playlist?list=PLUPQZsrl-pvqHromcvDcd_tWzDPuskKL9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="worship__platform-btn worship__platform-btn--youtube"
                  aria-label="Watch on YouTube"
                >
                  <span className="worship__platform-icon worship__platform-icon--youtube" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </span>
                  <span className="worship__platform-name">YouTube</span>
                </a>
              </li>
            </ul>

            <div className="worship__listen-actions">
              <a className="worship__cta-btn worship__cta-btn--secondary" href="/streaming">
                Watch Live
              </a>
            </div>
          </div>
        </section>

        <section id="quick-links" className="worship__section worship__quick-links" aria-labelledby="worship-quick-title">
          <div className="worship__container">
            <h2 id="worship-quick-title" className="worship__section-title worship__quick-title">
              Explore NBCFC
            </h2>
            <nav className="worship__quick-nav" aria-label="Explore NBCFC">
              <ul className="worship__quick-list">
                <li>
                  <a className="worship__quick-link" href="/sermons">
                    Sermons
                  </a>
                </li>
                <li>
                  <a className="worship__quick-link" href="/streaming">
                    Watch Live
                  </a>
                </li>
                <li>
                  <a className="worship__quick-link" href="/events">
                    Events
                  </a>
                </li>
                <li>
                  <a className="worship__quick-link" href="/giving">
                    Giving
                  </a>
                </li>
                <li>
                  <a className="worship__quick-link" href="/contact">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
}
