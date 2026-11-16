"use client";

import React, { useEffect, useRef, useState, useCallback, memo } from "react";
import Link from "next/link";
import Image from "next/image";
import "./Ministries.css";

// Memoized ministry data.
// Card images are asked for at w_720 because the card is clamp(280px, 85vw, 360px)
// wide — 720 covers a 360px card at 2× DPR and nothing more. The first entry used
// to carry no Cloudinary transform at all, so a 359 KB original was shipped for a
// 260px card. `next/image` cannot re-cut these: they are `unoptimized` (see the
// card below), so the width has to come from Cloudinary.
const MINISTRIES_DATA = [
  {
    id: 9,
    category: "Faith",
    title: "New Believers",
    description: "New to the faith? Start here with resources and guidance for your journey.",
    link: "Start Here",
    href: "/new-believers",
    imageUrl: "https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,w_720/v1786449677/756894656_1550327043252303_2501714087367523465_n_gg5xav.jpg"
  },
  {
    id: 8,
    category: "Community",
    title: "Small Groups",
    description: "Connect in community and grow together in a small group.",
    link: "Find a Group",
    href: "/groups",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_720/v1773051761/641569304_1300866938732702_8690729292482294280_n_gt27wx.jpg"
  },
  {
    id: 7,
    category: "Growth",
    title: "Growth Track",
    description: "Discover your purpose and take your next step with us.",
    link: "Get Started",
    href: "/growth-track",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_720/v1773306030/544635950_1163587079127356_7738841052693622248_n_jxckrw.jpg"
  },
  {
    id: 2,
    category: "Outreach",
    title: "NBCFC Cares",
    description: "Serve our community and make a difference through outreach programs.",
    link: "Learn More",
    href: "/nbcfc-cares",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_720/v1773916796/593868811_1235676128585117_9016686270791504623_n_reej8v.jpg"
  },
  {
    id: 3,
    category: "Bible School",
    title: "Supernatural Bible Institute",
    description: "Deepen your understanding of God's Word through our Bible institute.",
    link: "Enroll Now",
    href: "/supernatural-bible-institute",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_720/v1773230016/592863432_1235500718602658_1797101264800074296_n_tdddfn.jpg"
  },
  {
    id: 6,
    category: "Next Step",
    title: "Baptism",
    description: "Take your next step in faith through water baptism.",
    link: "Learn More",
    href: "/baptism",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_720/v1773304038/596570652_1239892981496765_6857643777926085977_n_uofunc.jpg"
  },
  {
    id: 4,
    category: "Generosity",
    title: "Give",
    description: "Support our mission and help us reach more people with the love of God.",
    link: "Give Now",
    href: "/giving",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_720/v1773230003/559553571_1187705096715554_7665461059308257233_n_ygxuyi.jpg"
  },
  {
    id: 5,
    category: "Care",
    title: "Request Prayer",
    description: "Submit your prayer requests and let our community intercede for your needs.",
    link: "Submit Request",
    href: "/nbcfc-cares",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_720/v1773227718/625947307_1283278387158224_1991757199194853797_n_tbnx6r.jpg"
  }
];

// Memoized Ministry Card Component
const MinistryCard = memo(function MinistryCard({ ministry, index }) {
  return (
    <Link
      key={`${ministry.id}-${index}`}
      href={ministry.href || "#"}
      /*
        No `aria-label` here on purpose. The link is named by the text it
        displays, so the accessible name and the visible text are the same
        string by construction and cannot drift apart when the copy changes.

        An explicit label was tried first and failed SC 2.5.3 twice: it dropped
        the category entirely, and once that was added the em dashes between
        the parts meant the name no longer contained the visible text as a
        contiguous run. Deriving the name from the content removes the whole
        class of bug rather than tuning it.

        The photo below is decorative — the heading beside it already names the
        ministry — so its alt is empty and it contributes nothing to the name.
      */
      className={`ministry-card ministry-card--${ministry.id} ministry-card--with-image`}
    >
      <div className="ministry-content">
        {ministry.imageUrl && (
          <div className="ministry-image-wrapper">
            <Image
              src={ministry.imageUrl}
              alt=""
              className="ministry-image"
              fill
              sizes="(max-width: 767px) 80vw, 260px"
              loading="lazy"
              unoptimized
            />
          </div>
        )}
        <div className="ministry-overlay" aria-hidden="true" />

        <div className="ministry-topline">
          <span className="ministry-category">{ministry.category}</span>
        </div>

        <div className="ministry-body">
          <h3 className="ministry-title">{ministry.title}</h3>
          <p className="ministry-description">{ministry.description}</p>
        </div>

        <span className="ministry-link">
          {ministry.link}
        </span>
      </div>
    </Link>
  );
});

function Ministries() {
  const scrollRef = useRef(null);
  const currentIndexRef = useRef(0);
  const autoTimerRef = useRef(null);
  const pausedRef = useRef(false);
  const [isDesktop, setIsDesktop] = useState(true);

  const scrollToCard = useCallback((index) => {
    const container = scrollRef.current;
    if (!container) return;

    const cards = container.querySelectorAll('.ministry-card');
    const total = cards.length;
    if (!total) return;

    const normalized = ((index % total) + total) % total;
    const card = cards[normalized];
    if (!card) return;

    const targetLeft = card.offsetLeft - (container.clientWidth - card.clientWidth) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    currentIndexRef.current = normalized;
  }, []);

  const handlePrev = useCallback(() => scrollToCard(currentIndexRef.current - 1), [scrollToCard]);
  const handleNext = useCallback(() => scrollToCard(currentIndexRef.current + 1), [scrollToCard]);

  // Auto-slide: lightweight interval using native scrollTo (GPU-accelerated, no RAM overhead)
  const startAutoSlide = useCallback(() => {
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    autoTimerRef.current = setInterval(() => {
      if (pausedRef.current) return;
      scrollToCard(currentIndexRef.current + 1);
    }, 3200);
  }, [scrollToCard]);

  const stopAutoSlide = useCallback(() => {
    if (autoTimerRef.current) {
      clearInterval(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const restartTimer = useCallback(() => {
    stopAutoSlide();
    startAutoSlide();
  }, [stopAutoSlide, startAutoSlide]);

  // Pause on hover / focus (saves resources, lets user interact)
  const handlePointerEnter = useCallback(() => { pausedRef.current = true; }, []);
  const handlePointerLeave = useCallback(() => { pausedRef.current = false; }, []);

  // Track screen size so we only auto-slide on desktop (mobile uses native swipe)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = () => setIsDesktop(mediaQuery.matches);

    handleChange();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  // Start / stop auto-slide based on desktop state
  useEffect(() => {
    if (isDesktop) {
      startAutoSlide();
    } else {
      stopAutoSlide();
    }
    return stopAutoSlide;
  }, [isDesktop, startAutoSlide, stopAutoSlide]);

  return (
    <section className="ministries" aria-labelledby="ministries-title">
      <div className="ministries-container">
        <div className="ministries-header">
          <span className="ministries-eyebrow">
            Find Your Place
          </span>
          <h2 id="ministries-title" className="ministries-title">Explore Ministry Life at NBCFC</h2>
          <p className="ministries-subtitle">
            Discipleship, community, outreach. Every ministry here is a doorway
            to belonging, growth, and purpose.
          </p>
        </div>

        {isDesktop && (
          <div className="ministries-nav" aria-label="Ministries navigation">
            <button
              type="button"
              className="ministries-nav__btn ministries-nav__btn--prev"
              onClick={() => { handlePrev(); restartTimer(); }}
              aria-label="Previous ministry"
            >
              ‹
            </button>
            <button
              type="button"
              className="ministries-nav__btn ministries-nav__btn--next"
              onClick={() => { handleNext(); restartTimer(); }}
              aria-label="Next ministry"
            >
              ›
            </button>
          </div>
        )}

        <div
          className="ministries-grid"
          ref={scrollRef}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        >
          {MINISTRIES_DATA.map((ministry, index) => (
            <MinistryCard
              key={`${ministry.id}-${index}`}
              ministry={ministry}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ministries;
