'use client';

import React, { useEffect, useState } from 'react';
import { Instagram } from 'lucide-react';
import Hero from '../../components/Hero/Hero';
import ServiceTimesStrip from '../../components/ServiceTimesStrip/ServiceTimesStrip';
import WhatsHappening from '../../components/WhatsHappening/WhatsHappening';
import LatestMessage from '../../components/LatestMessage/LatestMessage';
import Ministries from '../../components/Ministries/Ministries';
import GetInvolved from '../../components/GetInvolved/GetInvolved';
import PromoPopup from '../../components/PromoPopup/PromoPopup';
import HeartbeatPromoPopup from '../../components/HeartbeatPromoPopup/HeartbeatPromoPopup';
import './Home.css';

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
              <p className="home-leadership__lead">
                Under the leadership of{' '}
                <span className="home-leadership__highlight">Ps Nicky &amp; Ps Tyneal van der Westhuizen</span>, NBCFC is
                committed to seeing every believer encounter God, live in freedom, discover their purpose, and make a
                difference.
              </p>
              <div className="home-leadership__sig">
                <ul className="home-leadership__handles">
                  <li className="home-leadership__handle-item">
                    <a
                      className="home-leadership__handle"
                      href="https://www.instagram.com/njwest_the3rd/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="home-leadership__handle-icon" aria-hidden="true">
                        <Instagram />
                      </span>
                      <span className="home-leadership__handle-text">
                        <span className="home-leadership__handle-name">Pastor Nicky</span>
                        <span className="home-leadership__handle-at">@njwest_the3rd</span>
                      </span>
                    </a>
                  </li>
                  <li className="home-leadership__handle-item">
                    <a
                      className="home-leadership__handle"
                      href="https://www.instagram.com/tyneal_west/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="home-leadership__handle-icon" aria-hidden="true">
                        <Instagram />
                      </span>
                      <span className="home-leadership__handle-text">
                        <span className="home-leadership__handle-name">Pastor Tyneal</span>
                        <span className="home-leadership__handle-at">@tyneal_west</span>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <WhatsHappening />
      <LatestMessage />
      <Ministries />

      <GetInvolved />
      {popupReady ? (showHeartbeatPopup ? <HeartbeatPromoPopup /> : <PromoPopup />) : null}
    </div>
  );
}

export default Home;
