'use client';

import React, { useCallback, memo } from 'react';
import Hero from '../../components/Hero/Hero';
import ServiceTimesStrip from '../../components/ServiceTimesStrip/ServiceTimesStrip';
import LatestMessage from '../../components/LatestMessage/LatestMessage';
import OverflowingLove from '../../components/OverflowingLove/OverflowingLove';
import Connect from '../../components/Connect/Connect';
import Ministries from '../../components/Ministries/Ministries';
import GetInvolved from '../../components/GetInvolved/GetInvolved';
import PromoPopup from '../../components/PromoPopup/PromoPopup';
import './Home.css';

// Memoized Back to Top button
const BackToTop = memo(function BackToTop() {
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
    >
      ↑
    </button>
  );
});

const HOME_VISION_PILLARS = [
  { number: '01', label: 'Encounter God' },
  { number: '02', label: 'Live in Freedom' },
  { number: '03', label: 'Discover Purpose' },
  { number: '04', label: 'Make a Difference' },
];

function Home() {
  return (
    <div className="home">
      <Hero />
      <ServiceTimesStrip />
      <section className="home-series-showcase" aria-labelledby="home-series-title">
        <div className="home-series-showcase__vision">
          <header className="home-series-showcase__masthead">
            <span className="home-series-showcase__eyebrow">
              Our Vision &amp; Mission
            </span>
            <h2 id="home-series-title" className="home-series-showcase__title">
              Our Vision
            </h2>
            <p className="home-series-showcase__lede">
              We are a church family helping people Encounter God, Live in Freedom, Discover their Purpose
              &amp; Make a Difference.
            </p>
          </header>

          <div className="home-series-showcase__pillars" role="list" aria-label="NBCFC vision pillars">
            {HOME_VISION_PILLARS.map((pillar) => (
              <div key={pillar.number} className="home-series-showcase__pillar" role="listitem">
                <span className="home-series-showcase__pillar-label">{pillar.label}</span>
              </div>
            ))}
          </div>

          <blockquote
            className="home-series-showcase__mission"
            cite="https://www.nbcfc.co.za"
          >
            <p className="home-series-showcase__mission-label" id="home-mission-label">
              Mission
            </p>
            <p className="home-series-showcase__mission-text">
              To activate this generation in the supernatural power of God.
            </p>
          </blockquote>
        </div>

        <div className="home-series-row">
          <span className="home-series-row__kicker home-series-row__kicker--theme">Our 2026 Theme</span>
          <div className="home-series-row__panel home-series-row__panel--theme">
            <OverflowingLove />
          </div>
          <span className="home-series-row__kicker home-series-row__kicker--sunday">
            This Sunday at NBCFC
          </span>
          <div className="home-series-row__panel home-series-row__panel--sunday">
            <Connect />
          </div>
        </div>
      </section>
      <LatestMessage />
      <Ministries />
      <GetInvolved />
      <BackToTop />
      <PromoPopup delay={5000} />
    </div>
  );
}

export default Home;
