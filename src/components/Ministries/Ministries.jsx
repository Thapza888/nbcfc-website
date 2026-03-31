"use client";

import React, { useEffect, useRef, useState, useCallback, memo } from "react";
import Link from "next/link";
import Image from 'next/image';
import './Ministries.css';

// Memoized ministry data
const MINISTRIES_DATA = [
  {
    id: 2,
    title: "NBCFC Cares",
    description: "Serve our community and make a difference through outreach programs.",
    color: "nbcfc-gradient-2",
    link: "Learn More",
    href: "/nbcfc-cares",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1000/v1773916796/593868811_1235676128585117_9016686270791504623_n_reej8v.jpg"
  },
  {
    id: 3,
    title: "Supernatural Bible Institute",
    description: "Deepen your understanding of God's Word through our Bible institute.",
    color: "nbcfc-gradient-3",
    link: "Enroll Now",
    href: "/supernatural-bible-institute",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1000/v1773230016/592863432_1235500718602658_1797101264800074296_n_tdddfn.jpg"
  },
  {
    id: 6,
    title: "Baptism",
    description: "Take your next step in faith through water baptism.",
    color: "nbcfc-gradient-4",
    link: "Learn More",
    href: "/baptism",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1000/v1773304038/596570652_1239892981496765_6857643777926085977_n_uofunc.jpg"
  },
  {
    id: 7,
    title: "Growth Track",
    description: "Discover your purpose and take your next step with us.",
    color: "nbcfc-gradient-4",
    link: "Get Started",
    href: "/growth-track",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1000/v1773306030/544635950_1163587079127356_7738841052693622248_n_jxckrw.jpg"
  },
  {
    id: 8,
    title: "Small Groups",
    description: "Connect in community and grow together in a small group.",
    color: "nbcfc-gradient-5",
    link: "Find a Group",
    href: "/groups",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1000/v1773051761/641569304_1300866938732702_8690729292482294280_n_gt27wx.jpg"
  },
  {
    id: 4,
    title: "Give",
    description: "Support our mission and help us reach more people with the love of God.",
    color: "nbcfc-gradient-4",
    link: "Give Now",
    href: "/giving",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1000/v1773230003/559553571_1187705096715554_7665461059308257233_n_ygxuyi.jpg"
  },
  {
    id: 5,
    title: "Request Prayer",
    description: "Submit your prayer requests and let our community intercede for your needs.",
    color: "nbcfc-gradient-5",
    link: "Submit Request",
    href: "/nbcfc-cares",
    imageUrl: "https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1000/v1773227718/625947307_1283278387158224_1991757199194853797_n_tbnx6r.jpg"
  }
];

// Memoized Ministry Card Component
const MinistryCard = memo(function MinistryCard({ ministry, index }) {
  return (
    <Link
      key={`${ministry.id}-${index}`}
      href={ministry.href || "#"}
      className={`ministry-card ministry-card--${ministry.id} ministry-card--with-image`}
      aria-label={`${ministry.title} — ${ministry.description}`}
      role="listitem"
    >
      <div className="ministry-content">
        {ministry.imageUrl && (
          <div className="ministry-image-wrapper">
            <Image
              src={ministry.imageUrl}
              alt={ministry.title}
              className="ministry-image"
              fill
              sizes="(max-width: 767px) 80vw, 260px"
              loading="lazy"
            />
          </div>
        )}
        <h3 className="ministry-title">{ministry.title}</h3>
        <span className="ministry-link" aria-hidden="true">
          {ministry.link}
        </span>
      </div>
    </Link>
  );
});

function Ministries() {
  const scrollRef = useRef(null);
  const currentIndexRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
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

  // Track screen size so we can disable auto-scroll on mobile (swipe only)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = () => setIsDesktop(mediaQuery.matches);

    handleChange();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    // Fallback for older browsers
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  // Intersection Observer for lazy loading visibility
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const sectionEl = container.closest('section');
    if (!sectionEl || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(!!entry?.isIntersecting),
      { root: null, threshold: 0.1, rootMargin: '50px' }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  // Auto-scroll effect - only runs when in view, not hovered, and on desktop
  useEffect(() => {
    if (!isInView || isHovered || !isDesktop) return;

    const container = scrollRef.current;
    if (!container) return;

    const cards = container.querySelectorAll('.ministry-card');
    if (!cards.length) return;

    // Keep current index within bounds in case the number of cards changes
    currentIndexRef.current = Math.min(currentIndexRef.current, cards.length - 1);

    const intervalId = setInterval(() => {
      scrollToCard(currentIndexRef.current + 1);
    }, 4000); // Reduced from 3000ms to 4000ms for better performance

    return () => clearInterval(intervalId);
  }, [isInView, isHovered, isDesktop, scrollToCard]);

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => setIsHovered(false), []);

  return (
    <section className="ministries">
      <div className="ministries-container">
        <div className="ministries-header">
          <h2 className="ministries-title" aria-hidden="true"></h2>
          <p className="ministries-subtitle" aria-hidden="true"></p>
        </div>

        {isDesktop && (
          <div className="ministries-nav" aria-label="Ministries navigation">
            <button
              type="button"
              className="ministries-nav__btn ministries-nav__btn--prev"
              onClick={handlePrev}
              aria-label="Previous ministry"
            >
              ‹
            </button>
            <button
              type="button"
              className="ministries-nav__btn ministries-nav__btn--next"
              onClick={handleNext}
              aria-label="Next ministry"
            >
              ›
            </button>
          </div>
        )}

        <div
          className="ministries-grid"
          role="list"
          ref={scrollRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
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
