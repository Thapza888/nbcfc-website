'use client';

import React, { useCallback, memo } from 'react';
import Hero from '../../components/Hero/Hero';
import ServiceTimesStrip from '../../components/ServiceTimesStrip/ServiceTimesStrip';
import LatestMessage from '../../components/LatestMessage/LatestMessage';
import OverflowingLove from '../../components/OverflowingLove/OverflowingLove';
import Connect from '../../components/Connect/Connect';
import Ministries from '../../components/Ministries/Ministries';
import GetInvolved from '../../components/GetInvolved/GetInvolved';
import './Home.css';
import SurveyPopup from '../../components/SurveyPopup/SurveyPopup';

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

function Home() {
  return (
    <div className="home">
      <Hero />
      <ServiceTimesStrip />
      <LatestMessage />
      <div className="home-series-row">
        <OverflowingLove />
        <Connect />
      </div>
      <Ministries />
      <GetInvolved />
      <BackToTop />

      <SurveyPopup delay={5000} />
    </div>
  );
}

export default Home;
