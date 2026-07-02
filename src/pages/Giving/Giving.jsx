'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAnalytics } from '../../hooks/useAnalytics';
import './Giving.css';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

/** NBCFC PayFast payment page (PayFast Network short link) */
const PAYFAST_URL = 'https://payf.st/3suye';
const SNAPSCAN_URL = 'https://pos.snapscan.io/qr/PXMP4148';
const PAYFAST_LOGO = 'https://payment.payfast.io/eng/images/payfast-network-logo.png';
const SNAPSCAN_LOGO = 'https://pos.snapscan.io/images/qr/titlebar_logo.png';

const HERO_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1780559205/1E6A7406_vll1dv.jpg';

const BANKING = {
  bank: 'FNB',
  accountName: 'NBCFC',
  accountNumber: '62844306747',
  branchCode: '250655',
  reference: 'Name, Surname & Allocation',
};

/* Aligned with NBCFC 2025 Annual Report: Welfare & Outreach, Missions, Central Operations & Ministries, Facilities, Expansion/Building */
const IMPACT_AREAS = [
  {
    label: 'Welfare & Outreach',
    icon: 'globe',
    description: 'Food relief, counselling, and practical care for families and individuals in crisis.',
  },
  {
    label: 'Missions',
    icon: 'globe',
    description: 'Supporting local and international mission work, church plants, and outreach trips.',
  },
  {
    label: 'Ministries',
    icon: 'heart',
    description: 'Resourcing worship, teaching, care, and support ministries that serve the church weekly.',
  },
  {
    label: 'Youth & Kids',
    icon: 'users',
    description: 'Investing in next-generation gatherings, camps, curriculum, and safe environments.',
  },
  {
    label: 'Facilities',
    icon: 'building',
    description: 'Maintaining and improving our campus so every service is safe, excellent, and welcoming.',
  },
  {
    label: 'Building & Expansion',
    icon: 'church',
    description: 'Funding the Edgar Road property and future sites so more people can encounter Jesus.',
  },
];

const QUICK_LINKS = [
  { label: 'About NBCFC', href: '/about' },
  { label: 'Events', href: '/events' },
  { label: 'Growth Track', href: '/growth-track' },
  { label: 'Small Groups', href: '/small-groups' },
  { label: 'Contact Us', href: '/contact' },
];

const ADDITIONAL_RESOURCES = [
  {
    title: 'Budgeting Tool',
    description: 'Download our monthly budget template',
    href: '/Monthly%20Budget%20Template.xlsx',
    icon: 'budget',
    ariaLabel: 'Download monthly budget template',
    download: true,
  },
  {
    title: 'Building Project',
    description: 'Learn about our new building initiative',
    href: '/new-building-project',
    icon: 'building',
    ariaLabel: 'Learn about building project',
  },
];

const CONFESSIONS_PDF_URL = 'https://gpt2office-media.s3.amazonaws.com/media/media/1a199546-def3-11ef-91d2-5e44e0a73e38.pdf';
const ANNUAL_REPORT_2025_URL = '/Annual-Report-2026.pdf';

const CONFESSIONS = [
  {
    title: "Abraham's Blessing Belongs to Me",
    text: "Abraham's BLESSING belongs to me. Abundance and prosperity are God's will for my life, so I call myself debt free in Jesus' Name. I declare my mortgage, cars and debts are paid off. God's favor and BLESSING are active and operating in every area of my life.",
    scripture: 'Galatians 3:14-29; Romans 13:8; Psalm 5:12',
  },
  {
    title: 'Everything I Do Prospers and Succeeds',
    text: "Everything I do prospers and succeeds. The wisdom of God helps me to make sound financial decisions. I am blessed and highly favored among men.",
    scripture: 'Deuteronomy 30:9; Psalm 1:3',
  },
  {
    title: 'God is My Only Source',
    text: "My God supplies all my needs according to His riches in glory. He is Jehovah Jireh—my Provider. My job is not my source. My credit cards and my relatives are not my source. God is my only Source of supply, and I trust in Him.",
    scripture: 'Philippians 4:19',
  },
  {
    title: 'I Refuse to Worry',
    text: "I refuse to worry about my financial situation. I will not fall into the temptation to fear or have anxiety or any care. I cast my cares over onto the Lord because if He takes care of the birds and flowers, He'll certainly take care of me.",
    scripture: 'Matthew 6:25-34',
  },
];

const GIVING_SECTION_IDS = [
  { id: 'giving-impact', label: 'Where Giving Goes' },
  { id: 'giving-ways', label: 'Ways to Give' },
  { id: 'banking-details', label: 'Banking' },
  { id: 'give-online', label: 'Give Online' },
  { id: 'giving-resources', label: 'Resources' },
  { id: 'giving-confessions', label: 'Confessions' },
  { id: 'giving-verse', label: 'Verse' },
  { id: 'giving-overview', label: 'Overview' },
  { id: 'giving-quick', label: 'Explore' },
];

function Giving() {
  useAnalytics('Giving');
  const [payAmount, setPayAmount] = useState('50');
  const [openConfessionIndex, setOpenConfessionIndex] = useState(0);
  const [isPastHero, setIsPastHero] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    const hero = document.querySelector('.giving__hero');
    if (!hero) return;
    const check = () => setIsPastHero(hero.getBoundingClientRect().bottom < 0);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSectionId(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    GIVING_SECTION_IDS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (_) { }
  };

  const getSafePayAmount = (value) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 1) return 1;
    return Math.min(999999, Math.floor(parsed));
  };

  return (
    <div className="giving">
      <main className="giving__main" id="main-content" aria-label="Give – support the mission">
        <section className="giving__hero" aria-label="Give">
          <div className="giving__hero-bg" aria-hidden="true">
            <motion.img
              src={HERO_IMAGE}
              alt=""
              className="giving__hero-img"
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.4 }}
              transition={{ duration: 1.3, ease: 'easeOut' }}
            />
          </div>
          <div className="giving__hero-overlay" aria-hidden="true" />
          <motion.div
            className="giving__hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          >
            <span className="giving__hero-eyebrow">Support the Mission</span>
            <h1 className="giving__hero-title">Give</h1>
            <p className="giving__hero-subtitle">
              Your generosity helps us reach people, support ministries, and make a difference in our community and beyond.
            </p>
            <div className="giving__hero-actions">
              <a href="#give-online" className="giving__hero-btn giving__hero-btn--primary">
                Give Online
              </a>
              <a href="#banking-details" className="giving__hero-btn giving__hero-btn--ghost">
                Bank transfer
              </a>
            </div>
          </motion.div>
        </section>

        <nav className={`giving-timeline-nav ${isPastHero ? 'giving-timeline-nav--visible' : ''}`} aria-label="Give page sections">
          <div className="giving-timeline-nav__track" aria-hidden="true" />
          <ul className="giving-timeline-nav__list">
            {GIVING_SECTION_IDS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <li key={item.id} className={`giving-timeline-nav__item${isActive ? ' giving-timeline-nav__item--active' : ''}`}>
                  <button
                    type="button"
                    className={`giving-timeline-nav__link${isActive ? ' giving-timeline-nav__link--active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <span className="giving-timeline-nav__dot" aria-hidden="true" />
                    <span className="giving-timeline-nav__label">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="giving__container">
          {/* Impact */}
          <motion.section
            id="giving-impact"
            className="giving__section giving__section--impact"
            aria-labelledby="giving-impact-title"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 id="giving-impact-title" className="giving__section-title giving__impact-title">Where Your Giving Goes</h2>
            <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
            <p className="giving__section-intro giving__impact-intro">
              Your giving supports welfare and outreach, missions, ministries, youth and kids, facilities, and our building and expansion—including the new property on Edgar Road, Eveleigh. Every seed matters; every cent has purpose. See our <a href={ANNUAL_REPORT_2025_URL} className="giving__impact-report-link" target="_blank" rel="noopener noreferrer">Annual Report</a> for the full financial breakdown.
            </p>
            <motion.ul
              className="giving__impact-list"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
              }}
            >
              {IMPACT_AREAS.map(({ label, icon, description }) => (
                <motion.li
                  key={label}
                  className="giving__impact-item"
                  variants={fadeUp}
                >
                  <span className={`giving__impact-icon giving__impact-icon--${icon}`} aria-hidden="true">
                    {icon === 'globe' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                    )}
                    {icon === 'heart' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                    )}
                    {icon === 'users' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                    )}
                    {icon === 'building' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01M9 14h.01M15 14h.01M9 18h.01M15 18h.01" /></svg>
                    )}
                    {icon === 'church' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 22v-4M14 22v-4M18 8V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v2M18 22H6a2 2 0 0 1-2-2V8M22 22v-6M4 22V8M12 2v4" /><path d="M12 12h.01" /></svg>
                    )}
                  </span>
                  <div className="giving__impact-body">
                    <span className="giving__impact-label">{label}</span>
                    <p className="giving__impact-description">{description}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.section>

          {/* Ways to give */}
          <motion.section
            id="giving-ways"
            className="giving__section giving__section--cards"
            aria-labelledby="giving-ways-title"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="giving__section-head">
              <h2 id="giving-ways-title" className="giving__section-title">Ways to Give</h2>
              <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
              <p className="giving__section-intro giving__section-intro--center">
                Choose the option that works best for you.
              </p>
            </div>
            <div className="giving__cards">
              <motion.div className="giving__card" variants={fadeUp} whileHover={{ y: -4 }}>
                <h3 className="giving__card-title">Give Online</h3>
                <p className="giving__card-text">
                  Give with SnapScan or PayFast. Choose your preferred option below.
                </p>
                <a
                  href="#give-online"
                  className="giving__card-btn giving__card-btn--primary"
                  aria-label="Go to give online options"
                >
                  Choose how to give →
                </a>
              </motion.div>
              <motion.div className="giving__card" variants={fadeUp} whileHover={{ y: -4 }}>
                <h3 className="giving__card-title">EFT / Bank Transfer</h3>
                <p className="giving__card-text">
                  Use the banking details below for a direct transfer. Please use the reference so we can allocate your gift.
                </p>
                <a href="#banking-details" className="giving__card-btn">
                  See banking details →
                </a>
              </motion.div>
              <motion.div className="giving__card" variants={fadeUp} whileHover={{ y: -4 }}>
                <h3 className="giving__card-title">In Person</h3>
                <p className="giving__card-text">
                  Give during our services on Sunday. Offering baskets are available at 8:30 AM, 10:30 AM, and 5:00 PM.
                </p>
                <a href="/visit" className="giving__card-btn">
                  Plan your visit →
                </a>
              </motion.div>
            </div>
          </motion.section>

          {/* Banking */}
          <motion.section
            id="banking-details"
            className="giving__section"
            aria-labelledby="giving-banking-title"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            <div className="giving__section-head">
              <h2 id="giving-banking-title" className="giving__section-title">Banking Information</h2>
              <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
              <p className="giving__section-intro giving__section-intro--center">
                For EFT or direct deposit. Use the reference so we can identify your gift.
              </p>
            </div>
            <div className="giving__banking-card">
              <div className="giving__banking-card-header">
                <span className="giving__banking-card-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                </span>
                <h3 className="giving__banking-card-title">FNB Account Details</h3>
                <span className="giving__banking-secure">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                  SECURE BANKING
                </span>
              </div>
              <div className="giving__banking-fields">
                {[
                  { key: 'bank', label: 'BANK', value: BANKING.bank },
                  { key: 'accountName', label: 'ACCOUNT NAME', value: BANKING.accountName },
                  { key: 'accountNumber', label: 'ACCOUNT NUMBER', value: BANKING.accountNumber },
                  { key: 'branchCode', label: 'BRANCH CODE', value: BANKING.branchCode },
                  { key: 'reference', label: 'REFERENCE', value: BANKING.reference },
                ].map(({ key, label, value }) => (
                  <div key={key} className="giving__banking-field">
                    <span className="giving__banking-field-label">{label}</span>
                    <span className="giving__banking-field-value">{value}</span>
                    <button
                      type="button"
                      className="giving__banking-copy"
                      onClick={() => copyToClipboard(value, key)}
                      aria-label={`Copy ${label}`}
                      title="Copy"
                    >
                      {copiedField === key ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                      )}
                    </button>
                  </div>
                ))}
              </div>
              <p className="giving__banking-secure-footer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                Your banking information is secure and encrypted
              </p>
            </div>
          </motion.section>

          {/* Give online */}
          <motion.section
            id="give-online"
            aria-labelledby="giving-online-title"
            className="giving__section giving__section--payment-methods"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="giving__section-head">
              <h2 id="giving-online-title" className="giving__section-title">Give Online</h2>
              <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
              <p className="giving__section-intro giving__section-intro--center">
                Choose how you want to give. Secure giving via SnapScan or PayFast.
              </p>
            </div>
            <div className="giving__payment-cards">
              <motion.div className="giving__payment-card" variants={fadeUp} whileHover={{ y: -4 }}>
                <img
                  src={SNAPSCAN_LOGO}
                  alt="SnapScan"
                  className="giving__payment-logo-inline"
                  width="120"
                  height="40"
                />
                <a
                  href={SNAPSCAN_URL}
                  className="giving__payment-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Give with SnapScan – opens in new tab"
                >
                  Give with SnapScan
                </a>
              </motion.div>
              <motion.div className="giving__payment-card" variants={fadeUp} whileHover={{ y: -4 }}>
                <img
                  src={PAYFAST_LOGO}
                  alt="PayFast"
                  className="giving__payment-logo-inline"
                  width="120"
                  height="40"
                />
                <div className="giving__payment-payfast">
                  <label className="giving__payment-amount-label" htmlFor="giving-payfast-amount">
                    AMOUNT
                  </label>
                  <div className="giving__payment-amount-row">
                    <input
                      id="giving-payfast-amount"
                      type="number"
                      min={1}
                      max={999999}
                      step={1}
                      value={payAmount}
                      onChange={(e) => {
                        const rawValue = e.target.value;
                        if (rawValue === '') {
                          setPayAmount('');
                          return;
                        }
                        if (/^\d+$/.test(rawValue)) {
                          setPayAmount(rawValue);
                        }
                      }}
                      onBlur={() => setPayAmount(String(getSafePayAmount(payAmount)))}
                      className="giving__payment-amount-input"
                      aria-label="Amount in Rand"
                    />
                    <a
                      href={PAYFAST_URL}
                      className="giving__payment-pay-now"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Give R${getSafePayAmount(payAmount)} now via PayFast – opens in new tab`}
                    >
                      GIVE NOW
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* Resources */}
          <motion.section
            id="giving-resources"
            className="giving__section giving__section--resources"
            aria-labelledby="giving-resources-title"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="giving__section-head">
              <h2 id="giving-resources-title" className="giving__section-title">Additional Resources</h2>
              <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
            </div>
            <div className="giving__resources">
              {ADDITIONAL_RESOURCES.map(({ title, description, href, icon, ariaLabel, download: isDownload }) => (
                <motion.a
                  key={title}
                  href={href}
                  className="giving__resource-card"
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  aria-label={ariaLabel}
                  target={isDownload ? '_blank' : undefined}
                  rel={isDownload ? 'noopener noreferrer' : undefined}
                  download={isDownload ? 'Monthly-Budget-Template.xlsx' : undefined}
                >
                  <span className={`giving__resource-icon giving__resource-icon--${icon}`} aria-hidden="true">
                    {icon === 'budget' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <path d="M14 2v6h6M12 13H8M16 17H8M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {icon === 'building' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01M9 14h.01M15 14h.01M9 18h.01M15 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </svg>
                    )}
                  </span>
                  <div className="giving__resource-body">
                    <h3 className="giving__resource-title">{title}</h3>
                    <p className="giving__resource-desc">{description}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.section>

          {/* Confessions */}
          <motion.section
            id="giving-confessions"
            className="giving__section giving__section--confessions"
            aria-labelledby="giving-confessions-title"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="giving__confessions-head">
              <h2 id="giving-confessions-title" className="giving__section-title giving__confessions-title">Confessions for Finances</h2>
              <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
              <p className="giving__confessions-intro">
                Speak these financial confessions over your life and trust God for abundance and provision.
              </p>
              <p className="giving__confessions-tip">
                <span className="giving__confessions-tip-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
                </span>
                Click on each confession below to reveal the full text and scripture references.
              </p>
              <a
                href={CONFESSIONS_PDF_URL}
                className="giving__confessions-download"
                target="_blank"
                rel="noopener noreferrer"
                download="Confessions-for-Finances.pdf"
                aria-label="Download full confessions PDF"
              >
                <span className="giving__confessions-download-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                </span>
                Download PDF
              </a>
            </div>
            <div className="giving__confessions-accordion" role="region" aria-label="Financial confessions">
              {CONFESSIONS.map(({ title, text, scripture }, index) => {
                const isOpen = openConfessionIndex === index;
                return (
                  <div
                    key={title}
                    className={`giving__confession-item ${isOpen ? 'giving__confession-item--open' : ''}`}
                  >
                    <button
                      type="button"
                      className="giving__confession-trigger"
                      onClick={() => setOpenConfessionIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={`confession-content-${index}`}
                      id={`confession-trigger-${index}`}
                    >
                      <span className="giving__confession-title">{title}</span>
                      <span className="giving__confession-chevron" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                      </span>
                    </button>
                    <div
                      id={`confession-content-${index}`}
                      role="region"
                      aria-labelledby={`confession-trigger-${index}`}
                      aria-hidden={!isOpen}
                      className={`giving__confession-content ${isOpen ? 'giving__confession-content--open' : ''}`}
                    >
                      <div className="giving__confession-inner">
                        <p className="giving__confession-text">{text}</p>
                        <cite className="giving__confession-scripture">({scripture})</cite>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* Verse */}
          <motion.section
            id="giving-verse"
            className="giving__section giving__section--verse"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <blockquote className="giving__verse">
              <p className="giving__verse-text">“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.”</p>
              <cite className="giving__verse-ref">— 2 Corinthians 9:7 (NIV)</cite>
            </blockquote>
          </motion.section>

          {/* Overview */}
          <motion.section
            id="giving-overview"
            className="giving__section giving__section--overview"
            aria-labelledby="giving-overview-title"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="giving__section-head">
              <h2 id="giving-overview-title" className="giving__section-title">2025 Ministry Overview</h2>
              <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
            </div>
            <p className="giving__overview-intro">
              In 2025, our ministry experienced remarkable growth—welcoming new members, launching impactful ministries, and deepening our spiritual reach in the community. With faithful stewardship, we managed tithes, offerings, and building projects transparently, ensuring every resource served God&apos;s purpose. Through mission work, events, and hands-on outreach, we witnessed lives transformed and the love of Christ powerfully demonstrated beyond our walls.
            </p>
            <a
              href={ANNUAL_REPORT_2025_URL}
              className="giving__overview-download"
              target="_blank"
              rel="noopener noreferrer"
              download="Annual-Report-2025.pdf"
              aria-label="Download 2025 Annual Report PDF"
            >
              <span className="giving__overview-download-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              </span>
              Download Annual Report
            </a>
          </motion.section>

          {/* Quick links */}
          <motion.section
            id="giving-quick"
            className="giving__section giving__section--quick"
            aria-labelledby="giving-quick-title"
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="giving__section-head">
              <h2 id="giving-quick-title" className="giving__section-title">Explore NBCFC</h2>
              <span className="giving__accent-line giving__accent-line--center" aria-hidden="true" />
            </div>
            <div className="giving__quick-links">
              {QUICK_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="giving__quick-link">{label}</a>
              ))}
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}

export default Giving;
