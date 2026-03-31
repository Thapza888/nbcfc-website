'use client';

import React, { useEffect, useState, useCallback, memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Hero from '../../components/Hero/Hero';
import ServiceTimesStrip from '../../components/ServiceTimesStrip/ServiceTimesStrip';
import LatestMessage from '../../components/LatestMessage/LatestMessage';
import OverflowingLove from '../../components/OverflowingLove/OverflowingLove';
import Connect from '../../components/Connect/Connect';
import Ministries from '../../components/Ministries/Ministries';
import GetInvolved from '../../components/GetInvolved/GetInvolved';
import './Home.css';

// Memoized Easter Modal
const EasterModal = memo(function EasterModal({ onClose }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="easter-modal" aria-label="Easter at NBCFC promo">
      <div className="easter-modal__backdrop" onClick={onClose} />
      <div className="easter-modal__card">
        <Image
          src="https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_900/v1773224654/EASTER_AT_NBCFC_AD_FB.jpg_lh3naz.jpg"
          alt="Easter at NBCFC Ad"
          className="easter-modal__image"
          width={900}
          height={1125}
          sizes="(max-width: 640px) 92vw, 380px"
          loading="lazy"
        />
        <button
          type="button"
          className="easter-modal__close"
          onClick={onClose}
          aria-label="Close Easter promo"
        >
          ×
        </button>
        <h2 className="easter-modal__title">Plan your Easter weekend</h2>
        <p className="easter-modal__text">
          See Easter service times, what to expect, and answers to common questions.
        </p>
        <div className="easter-modal__actions">
          <Link
            href="/easter"
            className="easter-modal__btn easter-modal__btn--primary"
            onClick={onClose}
          >
            View Easter details
          </Link>
          <button
            type="button"
            className="easter-modal__btn easter-modal__btn--ghost"
            onClick={onClose}
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
});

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
  const [showEasterModal, setShowEasterModal] = useState(true);

  const handleCloseEasterModal = useCallback(() => {
    setShowEasterModal(false);
  }, []);

  return (
    <div className="home">
      {showEasterModal && <EasterModal onClose={handleCloseEasterModal} />}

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
    </div>
  );
}

export default Home;
