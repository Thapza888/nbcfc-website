'use client';

import React, { useEffect, useState } from 'react';
import Hero from '../../components/Hero/Hero';
import ServiceTimesStrip from '../../components/ServiceTimesStrip/ServiceTimesStrip';
import LatestMessage from '../../components/LatestMessage/LatestMessage';
import OverflowingLove from '../../components/OverflowingLove/OverflowingLove';
import Connect from '../../components/Connect/Connect';
import Ministries from '../../components/Ministries/Ministries';
import GetInvolved from '../../components/GetInvolved/GetInvolved';
import PromoPopup from '../../components/PromoPopup/PromoPopup';
import HeartbeatPromoPopup from '../../components/HeartbeatPromoPopup/HeartbeatPromoPopup';
import './Home.css';

const HOME_VISION_PILLARS = [
  {
    id: 'encounter',
    label: 'Encounter God',
    subtitle: 'Weekend Services',
    desc: 'Join us on Sundays for worship, teaching, and an atmosphere where people can meet God and take their next step in faith.',
    color: 'var(--nbcfc-primary, #458787)'
  },
  {
    id: 'freedom',
    label: 'Live in Freedom',
    subtitle: 'Small Groups',
    desc: 'Real life change happens in meaningful relationships. Find community, healing, and discipleship—because life is better together.',
    color: 'var(--nbcfc-secondary, #5d9c7e)'
  },
  {
    id: 'purpose',
    label: 'Discover Purpose',
    subtitle: 'Growth Track',
    desc: 'Discover your God-given gifts, grow in your calling, and find your place to serve in the church and community.',
    color: 'var(--nbcfc-primary, #458787)'
  },
  {
    id: 'difference',
    label: 'Make a Difference',
    subtitle: 'The Dream Team',
    desc: 'Use your gifts to serve others, create welcoming spaces, and help people experience the love of Christ through practical care.',
    color: 'var(--nbcfc-secondary, #5d9c7e)'
  },
];

function Home() {
  const [showHeartbeatPopup, setShowHeartbeatPopup] = useState(false);
  const [popupReady, setPopupReady] = useState(false);

  useEffect(() => {
    // Force heartbeat popup to be visible immediately (live now)
    setShowHeartbeatPopup(true);
    setPopupReady(true);
  }, []);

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
            {HOME_VISION_PILLARS.map((pillar) => {
              return (
                <div
                  key={pillar.id}
                  className="home-series-showcase__pillar"
                  role="listitem"
                  style={{ '--accent-color': pillar.color }}
                >
                  <div className="home-series-showcase__pillar-content">
                    <span className="home-series-showcase__pillar-subtitle">{pillar.subtitle}</span>
                    <h3 className="home-series-showcase__pillar-label">{pillar.label}</h3>
                    <p className="home-series-showcase__pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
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
            Friday 3 July at NBCFC
          </span>
          <div className="home-series-row__panel home-series-row__panel--sunday">
            <Connect />
          </div>
        </div>
      </section>
      <LatestMessage />
      <Ministries />
      <GetInvolved />
      {popupReady ? (showHeartbeatPopup ? <HeartbeatPromoPopup /> : <PromoPopup />) : null}
    </div>
  );
}

export default Home;
