'use client';

import React, { useEffect, useState } from 'react';
import Hero from '../../components/Hero/Hero';
import ServiceTimesStrip from '../../components/ServiceTimesStrip/ServiceTimesStrip';
import LatestMessage from '../../components/LatestMessage/LatestMessage';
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
    color: 'var(--nbcfc-primary, #458787)',
  },
  {
    id: 'freedom',
    label: 'Live in Freedom',
    subtitle: 'Small Groups',
    desc: 'Real life change happens in meaningful relationships. Find community, healing, and discipleship—because life is better together.',
    color: 'var(--nbcfc-secondary, #5d9c7e)',
  },
  {
    id: 'purpose',
    label: 'Discover Purpose',
    subtitle: 'Growth Track',
    desc: 'Discover your God-given gifts, grow in your calling, and find your place to serve in the church and community.',
    color: 'var(--nbcfc-primary, #458787)',
  },
  {
    id: 'difference',
    label: 'Make a Difference',
    subtitle: 'The Dream Team',
    desc: 'Use your gifts to serve others, create welcoming spaces, and help people experience the love of Christ through practical care.',
    color: 'var(--nbcfc-secondary, #5d9c7e)',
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
      </section>

      {/* Senior Pastors Leadership — mirrors Youth leadership section */}
      <section
        id="leadership"
        className="home-leadership"
        aria-labelledby="home-leadership-heading"
      >
        <div className="home-leadership__inner">
          <div className="home-leadership__split">
            <div className="home-leadership__frame">
              <span className="home-leadership__frame-accent" aria-hidden="true" />
              <div className="home-leadership__portrait">
                <img
                  src="https://res.cloudinary.com/drto6ifro/image/upload/q_auto:good,f_auto,w_1000,c_limit/v1786972198/1E6A4653_zijzdm.webp"
                  alt="Ps Nicky & Ps Tyneal van der Westhuizen — Senior Pastors of NBCFC"
                  className="home-leadership__photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="home-leadership__copy">
              <span className="home-leadership__eyebrow">Senior Pastors</span>
              <h2 id="home-leadership-heading" className="home-leadership__title">
                Meet our Senior Pastors
              </h2>
              <div className="home-leadership__rule" aria-hidden="true" />
              <p className="home-leadership__lead">
                Under the leadership of{' '}
                <span className="home-leadership__highlight">Ps Nicky &amp; Ps Tyneal van der Westhuizen</span>, NBCFC is
                committed to seeing every believer encounter God, live in freedom, discover their purpose, and make a
                difference.
              </p>
              <div className="home-leadership__sig">
                <p className="home-leadership__name">Ps Nicky &amp; Ps Tyneal</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LatestMessage />
      <Ministries />

      {/* Heartbeat Watch Party — event CTA */}
      <section className="home-heartbeat-watchparty" aria-labelledby="home-heartbeat-watchparty-title">
        <div className="home-heartbeat-watchparty__card">
          <div className="home-heartbeat-watchparty__content">
            <span className="home-heartbeat-watchparty__eyebrow">Heartbeat Conference</span>
            <h2 id="home-heartbeat-watchparty-title" className="home-heartbeat-watchparty__title">
              Want to host or join a Heartbeat watch party?
            </h2>
            <p className="home-heartbeat-watchparty__lead">
              Gather your friends, family, or small group and experience Heartbeat together wherever you are.
              Register as a host and we'll equip you with everything you need.
            </p>
            <a
              href="/heartbeat-conference-promo"
              className="home-heartbeat-watchparty__btn"
            >
              Learn more
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <GetInvolved />
      {popupReady ? (showHeartbeatPopup ? <HeartbeatPromoPopup /> : <PromoPopup />) : null}
    </div>
  );
}

export default Home;
