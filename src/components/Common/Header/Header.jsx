'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Menu, X, Search, ChevronDown, Home, Info, UserCheck, BookOpen,
  Phone, Users, Calendar, PlayCircle, Heart, MessageCircle,
  FileText, Globe, Music, MapPin, Zap, ArrowRight, Moon, Sun,
  Building2, Droplets, Sparkles, Shield, ShoppingBag, Eye,
  Mail, Facebook, Instagram, Youtube
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import { NBCFC_LOGO_ALT } from '../../../lib/image-alt';
import { isBeyondSurveyOpen } from '../../../lib/beyondSurveySchedule';
import { SEASONAL_HOME } from '../../Hero/heroVariant';
import './Header.css';

const NBCFC_LOGO_SRC = '/logo-white.png';
const NBCFC_LOGO_SRC_BLACK = '/logo-black.png';

const DRAWER_WHATSAPP_URL = 'https://wa.me/27824888582?text=Hi%20NBCFC';
const DRAWER_WHATSAPP_DISPLAY = '+27 82 488 8582';

function WhatsAppIcon({ size = 16, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── nav structure ─── */
const NAV_ITEMS = [
  {
    label: 'About',
    href: '/about',
    dropdown: [
      { label: 'Who We Are', href: '/about', icon: Info, desc: 'About NBCFC' },
      { label: 'Our Pastors', href: '/about/pastors', icon: UserCheck, desc: 'Meet our leadership team' },
      { label: 'Our Story', href: '/about/story', icon: BookOpen, desc: 'The NBCFC journey' },
      { label: 'Statement of Faith', href: '/statement-of-faith', icon: Shield, desc: 'What we believe' },
      { label: 'Locations', href: '/locations', icon: MapPin, desc: 'Where to find us' },
      { label: 'New Building', href: '/new-building-project', icon: Building2, desc: 'Our building project' },
      { label: 'Contact Us', href: '/contact', icon: Mail, desc: 'Get in touch' },
    ],
  },
  {
    label: 'Next Gen',
    href: '/kids',
    dropdown: [
      { label: 'NBCFC Kids', href: '/kids', icon: Users, desc: 'Children\'s ministry' },
      { label: '418 Youth', href: '/youth', icon: Calendar, desc: 'Youth ministry' },
    ],
  },
  {
    label: 'Next Steps',
    menuOnly: true,
    dropdown: [
      { label: 'Plan Your Visit', href: '/visit', icon: Eye, desc: 'First time? Start here' },
      { label: 'New Believers', href: '/new-believers', icon: Sparkles, desc: 'Welcome & next steps' },
      { label: 'Growth Track', href: '/growth-track', icon: ArrowRight, desc: 'Discover your purpose' },
      { label: 'Baptism', href: '/baptism', icon: Droplets, desc: 'Water baptism' },
      { label: 'Small Groups', href: '/small-groups', icon: Users, desc: 'Community & fellowship' },
    ],
  },
  {
    label: 'Watch & Listen',
    menuOnly: true,
    dropdown: [
      { label: 'Sermons', href: '/sermons', icon: PlayCircle, desc: 'Watch & listen' },
      { label: 'Events', href: '/events', icon: Calendar, desc: 'Upcoming events' },
      { label: 'Resources', href: '/resources', icon: BookOpen, desc: 'Tools, guides & content' },
    ],
  },
  {
    label: 'Ministries',
    menuOnly: true,
    dropdown: [
      { label: 'Bible Institute', href: '/supernatural-bible-institute', icon: Zap, desc: 'Supernatural Bible Institute' },
      { label: 'NBCFC Cares', href: '/nbcfc-cares', icon: Heart, desc: 'Care requests and support' },
      { label: 'NBCFC Worship', href: '/worship', icon: Music, desc: 'Our worship music' },
    ],
  },
];

/* ─── Search Highlight function ─── */
function highlightText(text, highlight) {
  if (!highlight || !highlight.trim()) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="search-palette__highlight">{part}</mark>
        ) : (
          part
        )
      )}
    </span>
  );
}

/* ─── Search Database — every page on the site ─── */
const SEARCH_DATABASE = [
  // ── Pages ──
  { label: 'Home',                href: '/',                              icon: Home,        desc: 'A life-giving church in the East Rand helping people encounter God, live in freedom, discover their purpose and make a difference.',                              category: 'Pages',             keywords: ['home','main','welcome','church','start','landing'] },
  { label: 'About NBCFC',         href: '/about',                         icon: Info,        desc: 'Who we are, what we believe, and our vision for the future.',                                        category: 'About',             keywords: ['about','who we are','vision','mission','beliefs','what we believe','church'] },

  // ── About ──
  { label: 'Our Pastors',         href: '/about/pastors',                 icon: UserCheck,   desc: 'Meet Dr. Nicky and Pastor Lillian van der Westhuizen — our founding pastors.',                        category: 'About',             keywords: ['pastor','leader','nicky','lillian','van der westhuizen','founders','leadership','team','senior pastor'] },
  { label: 'Our Story',           href: '/about/story',                   icon: BookOpen,    desc: 'The history, journey, vision, and mission of NBCFC from the beginning.',                             category: 'About',             keywords: ['history','story','journey','about','vision','mission','how we started','founded'] },
  { label: 'Statement of Faith',  href: '/statement-of-faith',            icon: BookOpen,    desc: 'What we believe — the core doctrines and biblical foundation of NBCFC.',                             category: 'About',             keywords: ['beliefs','doctrine','faith','statement','theology','biblical','foundation','creed','what we believe'] },
  { label: 'Locations',           href: '/locations',                     icon: MapPin,      desc: 'Find our physical address, campus map, and service venue information.',                              category: 'About',             keywords: ['location','address','directions','map','campus','venue','where','find us','service times'] },

  // ── Get Connected ──
  { label: 'Plan Your Visit',     href: '/visit',                         icon: Eye,         desc: 'Know what to expect — service times, parking, kids check-in, and what to wear.',                     category: 'Get Connected',     keywords: ['visit','first time','new','plan','expect','guest','visitor','service times','what to expect','parking','directions'] },
  { label: 'Next Steps',          href: '/next-steps',                    icon: ArrowRight,  desc: 'Your journey at NBCFC starts here — discover your next step of faith.',                              category: 'Get Connected',     keywords: ['next','steps','journey','path','start','begin','new','follow','growth'] },
  { label: 'New Believers',       href: '/new-believers',                 icon: Sparkles,    desc: 'Just gave your life to Christ? Start here with resources and next steps for new faith.',             category: 'Get Connected',     keywords: ['believer','new','saved','salvation','jesus','christian','faith','start','beginner','born again'] },
  { label: 'Growth Track',        href: '/growth-track',                  icon: ArrowRight,  desc: 'Discover your purpose and take your next step — membership, design, and team.',                      category: 'Get Connected',     keywords: ['growth','track','steps','purpose','class','belong','membership','partner','discover','design','team'] },
  { label: 'Small Groups',        href: '/small-groups',                  icon: Users,       desc: 'Find community, build relationships, and grow in faith together in a small group.',                 category: 'Get Connected',     keywords: ['group','cell','community','fellowship','friends','connect','join','home cell','small group','bible study'] },
  { label: 'Water Baptism',       href: '/baptism',                       icon: Droplets,    desc: 'Take your next step — celebrate your new life in Christ through water baptism.',                     category: 'Get Connected',     keywords: ['baptism','water','baptised','baptized','celebrate','step','sacrament','declaration','public'] },
  { label: 'Bible Institute SBI', href: '/supernatural-bible-institute',  icon: Zap,         desc: 'Supernatural Bible Institute — equipping you in the Word and supernatural ministry.',                 category: 'Get Connected',     keywords: ['sbi','bible','school','institute','college','study','class','learn','theology','supernatural','word','ministry','equip'] },
  { label: 'Serving',             href: '/serving',                       icon: Heart,       desc: 'Find your place to serve at NBCFC — use your gifts to make a difference.',                          category: 'Get Connected',     keywords: ['serve','serving','volunteer','team','ministry','gifts','talents','help','outreach'] },

  // ── Ministries ──
  { label: 'NBCFC Kids',          href: '/kids',                          icon: Users,       desc: 'A fun, faith-filled environment for children — toddlers to pre-teens — every Sunday.',              category: 'Ministries',        keywords: ['kids','children','sunday school','toddlers','baby','family','ministry','nursery','pre-teen'] },
  { label: '418 Youth',           href: '/youth',                         icon: Calendar,    desc: 'Empowering young people (ages 12–18) to influence culture and walk in purpose.',                    category: 'Ministries',        keywords: ['youth','teen','student','418','young','high school','friday','youth ministry','teenager'] },
  { label: 'NBCFC Worship',       href: '/worship',                       icon: Music,       desc: 'Our worship music — original releases, albums, and stream on Spotify.',                             category: 'Ministries',        keywords: ['worship','music','song','sing','band','praise','album','spotify','worship team','sound','original'] },
  { label: 'NBCFC Cares',         href: '/nbcfc-cares',                   icon: MessageCircle,desc: 'Submit prayer requests, ask for pastoral care, and get the support you need.',                     category: 'Ministries',        keywords: ['cares','care','prayer','request','help','support','counsel','hospital','pastoral care','pray'] },

  // ── Resources ──
  { label: 'Sermons',             href: '/sermons',                       icon: PlayCircle,  desc: 'Watch live or catch up on recent Sunday celebration messages and sermon series.',                   category: 'Resources',         keywords: ['sermon','watch','message','video','youtube','preach','teach','media','online','live','series','sunday'] },
  { label: 'Giving & Tithing',    href: '/giving',                        icon: Heart,       desc: 'Support the mission — convenient online tithes, offerings, and giving options.',                    category: 'Resources',         keywords: ['giving','give','money','tithe','offering','donate','support','contribution','banking','eft','online giving'] },
  { label: 'Resources Library',   href: '/resources',                     icon: BookOpen,    desc: 'Tools, guides, PDFs, and content to help you grow in your faith and daily walk.',                   category: 'Resources',         keywords: ['resources','guides','tools','faith','content','download','library','material','pdf','read'] },
  { label: 'Events',              href: '/events',                        icon: Calendar,    desc: 'See what is coming up at NBCFC — register for events, conferences, and activities.',                category: 'Resources',         keywords: ['events','calendar','schedule','upcoming','register','conference','meeting','what\'s on','activities'] },
  { label: 'Beyond Conference',   href: '/promo',                         icon: Sparkles,    desc: 'Our annual flagship conference — three nights of spiritual impartation and breakthrough.',           category: 'Resources',         keywords: ['beyond','conference','promo','register','ticket','speakers','limitless','annual','breakthrough','impartation'] },
  { label: 'Heartbeat Conference', href: '/heartbeat-conference-promo',   icon: Heart,       desc: 'Women\'s conference — a gathering for every woman to encounter God and find her heartbeat.',           category: 'Resources',         keywords: ['heartbeat','women','conference','ladies','women\'s','gathering','sister','pearl kupe','lillian'] },
  { label: 'Easter at NBCFC',     href: '/easter',                        icon: Sparkles,    desc: 'Easter services, events, and celebrations — experience the resurrection power of Jesus.',           category: 'Resources',         keywords: ['easter','resurrection','jesus','good friday','sunday','spring','celebration','holy week'] },
  { label: 'Streaming',           href: '/streaming',                     icon: Globe,       desc: 'Watch NBCFC services live online — YouTube, Facebook, and our streaming platform.',                 category: 'Resources',         keywords: ['streaming','live','watch','online','youtube','facebook','tv','broadcast','virtual'] },
  { label: 'New Building Project', href: '/new-building-project',         icon: Building2,   desc: 'Follow our journey as we build a new home for the church — partner with us.',                       category: 'Resources',         keywords: ['building','new','project','construction','partner','future','home','expansion','develop','growth'] },
  { label: 'Store',               href: '/store',                         icon: ShoppingBag, desc: 'Shop NBCFC merchandise, books, and resources online.',                                           category: 'Resources',         keywords: ['store','shop','merchandise','book','buy','online store','products','gear','apparel'] },
  { label: 'Products',            href: '/products',                      icon: ShoppingBag, desc: 'Browse our digital and physical products — sermons, books, and ministry resources.',              category: 'Resources',         keywords: ['products','shop','buy','digital','download','sermon','book','resource','merchandise'] },

  // ── Connect & Support ──
  { label: 'Contact Us',          href: '/contact',                       icon: Phone,       desc: 'Get in touch — phone, email, WhatsApp, and physical address.',                                     category: 'Connect & Support', keywords: ['contact','office','phone','email','number','address','whatsapp','reach','call','message'] },
  { label: 'Prayer Requests',     href: '/nbcfc-cares',                   icon: MessageCircle,desc: 'Submit a prayer request — our team will stand with you in faith.',                               category: 'Connect & Support', keywords: ['prayer','request','pray','praying','intercession','need','healing','breakthrough'] },
  { label: 'Give Online',         href: '/giving',                        icon: Heart,       desc: 'Quick and secure online giving — tithes, offerings, and building fund.',                           category: 'Connect & Support', keywords: ['give','online','donate','payment','secure','tithe','offering','now'] },

  // ── Legal / Info ──
  { label: 'Privacy Policy',      href: '/privacy-policy',                icon: Shield,      desc: 'How we collect, use, and protect your personal information.',                                     category: 'Legal',             keywords: ['privacy','policy','data','gdpr','personal','information','cookies','legal','protection'] },
  { label: 'Disclaimer',          href: '/disclaimer',                    icon: FileText,    desc: 'Terms of use, disclaimers, and legal information for the NBCFC website.',                          category: 'Legal',             keywords: ['disclaimer','terms','legal','conditions','use','copyright','policy'] },
];

const SEARCH_CATEGORIES = ['All', 'About', 'Get Connected', 'Ministries', 'Resources', 'Connect & Support', 'Legal'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const pathname = usePathname();
  const seasonalHome = SEASONAL_HOME && pathname === '/';
  const router = useRouter();
  const dropdownTimer = useRef(null);
  const searchInputRef = useRef(null);
  const drawerRef = useRef(null);
  const drawerCloseRef = useRef(null);

  const isActive = (href) => {
    if (!pathname) return false;
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);



  /* body lock */
  useEffect(() => {
    document.body.classList.toggle('drawer-open', mobileOpen || searchOpen);
    return () => document.body.classList.remove('drawer-open');
  }, [mobileOpen, searchOpen]);

  /* drawer focus trap + focus restoration */
  useEffect(() => {
    if (!mobileOpen) return;
    const panel = drawerRef.current;
    if (!panel) return;
    const previouslyFocused = document.activeElement;

    const getFocusable = () =>
      Array.from(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );

    const focusTimer = setTimeout(() => drawerCloseRef.current?.focus(), 60);

    const onKeyDown = (e) => {
      if (e.key !== 'Tab') return;
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    panel.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      panel.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [mobileOpen]);

  /* focus search input when palette opens */
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    } else {
      setSearchQuery('');
      setSelectedCategory('All');
      setSelectedIndex(0);
    }
  }, [searchOpen]);

  /* keyboard shortcuts */
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setSearchOpen(true); }
      if (e.key === 'Escape') { setSearchOpen(false); setMobileOpen(false); setActiveDropdown(null); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  /* dropdown hover with delay */
  const openDropdown = useCallback((key) => { clearTimeout(dropdownTimer.current); setActiveDropdown(key); }, []);
  const closeDropdown = useCallback(() => { dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 120); }, []);

  const toggleDropdown = useCallback((key) => {
    clearTimeout(dropdownTimer.current);
    setActiveDropdown((prev) => (prev === key ? null : key));
  }, []);

  const toggleMobileNav = useCallback(() => {
    setMobileOpen((prev) => !prev);
    setActiveDropdown(null);
  }, []);

  const handleNavTriggerKeyDown = useCallback((e, label) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown(label);
    }
    if (e.key === 'Escape') {
      setActiveDropdown(null);
    }
  }, [toggleDropdown]);

  const isMenuOnlyItem = (item) => item.menuOnly || !item.href || item.href === '#';

  /* filtered search results */
  const filteredResults = SEARCH_DATABASE.filter(item => {
    // category filter
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;

    const labelMatch = item.label.toLowerCase().includes(query);
    const descMatch = item.desc.toLowerCase().includes(query);
    const categoryMatch = item.category.toLowerCase().includes(query);
    const keywordMatch = item.keywords.some(kw => kw.toLowerCase().includes(query));
    return labelMatch || descMatch || categoryMatch || keywordMatch;
  });

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setSelectedIndex(0);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedIndex(0);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filteredResults.length > 0 ? (prev + 1) % filteredResults.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (filteredResults.length > 0 ? (prev - 1 + filteredResults.length) % filteredResults.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredResults.length > 0 && filteredResults[selectedIndex]) {
        router.push(filteredResults[selectedIndex].href);
        setSearchOpen(false);
      }
    }
  };

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : 'header--top'}${seasonalHome ? ' header--seasonal' : ''}`} role="banner">
        <div className="header__container">

          {/* ── LEFT: hamburger + logo ── */}
          <div className="header__left">
            <button
              type="button"
              className="header__hamburger"
              onClick={toggleMobileNav}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <span className="header__hamburger-bar" />
              <span className="header__hamburger-bar" />
              <span className="header__hamburger-bar" />
            </button>

            <Link
              href="/"
              className={`header__logo${mobileOpen ? ' header__logo--shimmer' : ''}`}
              aria-label="NBCFC Home"
            >
              <img
                src={NBCFC_LOGO_SRC}
                alt={NBCFC_LOGO_ALT}
                className="header__logo-img header__logo-img--white"
              />
              <img
                src={NBCFC_LOGO_SRC_BLACK}
                alt=""
                aria-hidden="true"
                className="header__logo-img header__logo-img--black"
              />
              {/* Seasonal homepage mark: the same flame, cut out of a candle
                  gradient. Masked rather than redrawn, so the silhouette is the
                  brand asset itself and nothing was traced by eye. Decorative —
                  the link already carries the name. */}
              <span className="header__logo-flame" aria-hidden="true" />
            </Link>
          </div>

          {/* ── CENTRE: desktop nav ── */}
          <nav className="header__nav" role="navigation" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              item.dropdown ? (
                <div
                  key={item.label}
                  className="header__nav-item header__nav-item--has-dropdown"
                  onMouseEnter={() => openDropdown(item.label)}
                  onMouseLeave={closeDropdown}
                >
                  {isMenuOnlyItem(item) ? (
                    <button
                      type="button"
                      className="header__nav-link header__nav-trigger"
                      aria-label={`${item.label} menu`}
                      aria-haspopup="true"
                      aria-expanded={activeDropdown === item.label}
                      onClick={() => toggleDropdown(item.label)}
                      onKeyDown={(e) => handleNavTriggerKeyDown(e, item.label)}
                    >
                      {item.label}
                      <ChevronDown className={`header__nav-chevron ${activeDropdown === item.label ? 'header__nav-chevron--open' : ''}`} aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className={`header__nav-link ${isActive(item.href) ? 'header__nav-link--active' : ''}`}
                      aria-haspopup="true"
                      aria-expanded={activeDropdown === item.label}
                    >
                      {item.label}
                      <ChevronDown className={`header__nav-chevron ${activeDropdown === item.label ? 'header__nav-chevron--open' : ''}`} aria-hidden="true" />
                    </a>
                  )}

                  {/* Mega menu (desktop) */}
                  <div
                    className={`header__mega ${activeDropdown === item.label ? 'header__mega--open' : ''}`}
                    role="menu"
                    aria-label={`${item.label} submenu`}
                  >
                    <div className="header__mega-grid">
                      {item.dropdown.map((sub) => {
                        const Icon = sub.icon;
                        return (
                          <a key={sub.label} href={sub.href} className="header__mega-item" role="menuitem">
                            <span className="header__mega-icon-wrap">
                              <Icon className="header__mega-icon" aria-hidden="true" />
                            </span>
                            <span className="header__mega-text">
                              <span className="header__mega-label">{sub.label}</span>
                              <span className="header__mega-desc">{sub.desc}</span>
                            </span>
                            <ArrowRight className="header__mega-arrow" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div key={item.label} className="header__nav-item">
                  <a
                    href={item.href}
                    className={`header__nav-link ${isActive(item.href) ? 'header__nav-link--active' : ''}`}
                  >
                    {item.label}
                  </a>
                </div>
              )
            ))}
          </nav>

          {/* ── RIGHT: search + theme + give ── */}
          <div className="header__right">
            <button
              type="button"
              className="header__search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search className="header__search-icon" aria-hidden="true" />
              <span className="header__search-label">Search</span>
              {/* The ⌘K glyph is supplied by CSS (see Header.css). As a DOM text
                  node it counted as visible text, so this button's rendered text
                  was "Search⌘K" while its accessible name is "Search" — axe
                  label-content-name-mismatch / WCAG 2.5.3. Empty here, drawn in
                  CSS, visually identical. */}
              <kbd className="header__search-kbd" aria-hidden="true" />
            </button>

            <ThemeSwitcher />

            <a href="/visit" className="header__visit-btn">
              Plan a Visit
            </a>

            <a href="/giving" className="header__give-btn">
              Give
            </a>
          </div>
        </div>
      </header>

      {/* ══════════════ SEARCH PALETTE ══════════════ */}
      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)} role="dialog" aria-label="Search" aria-modal="true">
          <div className="search-palette" onClick={(e) => e.stopPropagation()}>
            <div className="search-palette__bar">
              <Search className="search-palette__icon" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                className="search-palette__input"
                placeholder="Search pages, sermons, events, keywords…"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                aria-label="Search input"
              />
              {searchQuery && (
                <button className="search-palette__clear" onClick={() => handleSearchChange('')} aria-label="Clear search">
                  <X className="search-palette__clear-icon" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className="search-palette__cancel"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <span className="search-palette__cancel-text">Cancel</span>
                <kbd className="search-palette__cancel-kbd">ESC</kbd>
              </button>
            </div>

            {/* Category Pills / Quick Filters */}
            <div className="search-palette__categories">
              {SEARCH_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`search-palette__category-pill ${selectedCategory === cat ? 'search-palette__category-pill--active' : ''}`}
                  onClick={() => handleCategorySelect(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="search-palette__results">
              {/* Popular searches when query is empty and category is 'All' */}
              {!searchQuery.trim() && selectedCategory === 'All' && (
                <div className="search-palette__popular">
                  <p className="search-palette__hint">Popular Searches</p>
                  <div className="search-palette__popular-tags">
                    {[
                      { label: 'Sermons', href: '/sermons' },
                      { label: 'Growth Track', href: '/growth-track' },
                      { label: 'Plan Your Visit', href: '/visit' },
                      { label: 'Giving', href: '/giving' },
                      { label: 'NBCFC Kids', href: '/kids' },
                      { label: 'Events', href: '/events' },
                      { label: 'Prayer Request', href: '/nbcfc-cares' },
                      { label: 'New Building', href: '/new-building-project' },
                    ].map((tag) => (
                      <button
                        key={tag.label}
                        type="button"
                        className="search-palette__popular-tag"
                        onClick={() => {
                          router.push(tag.href);
                          setSearchOpen(false);
                        }}
                      >
                        {tag.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Results count indicator */}
              {searchQuery.trim() && (
                <p className="search-palette__hint search-palette__hint--count">
                  {filteredResults.length}{' '}
                  {filteredResults.length === 1 ? 'result' : 'results'}
                  {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
                </p>
              )}

              {/* No query, category selected — show category heading */}
              {!searchQuery.trim() && selectedCategory !== 'All' && (
                <p className="search-palette__hint">{selectedCategory}</p>
              )}

              {/* Grouped results with category dividers */}
              <div className="search-palette__results-list">
                {(() => {
                  // Group results by category, preserving display order
                  const categoryOrder = ['About', 'Get Connected', 'Ministries', 'Resources', 'Connect & Support', 'Pages', 'Legal'];
                  const grouped = {};
                  filteredResults.forEach((item) => {
                    if (!grouped[item.category]) grouped[item.category] = [];
                    grouped[item.category].push(item);
                  });

                  const sortedCategories = categoryOrder.filter((cat) => grouped[cat]);
                  const globalIndexRef = { current: 0 };

                  return sortedCategories.map((cat) => {
                    const items = grouped[cat];
                    const sectionStartIndex = globalIndexRef.current;
                    globalIndexRef.current += items.length;

                    return (
                      <div key={cat} className="search-palette__category-group">
                        {/* Show category divider only when search has results across categories */}
                        {(selectedCategory === 'All' || searchQuery.trim()) && (
                          <span className="search-palette__category-divider">{cat}</span>
                        )}
                        {items.map((item, itemIndex) => {
                          const Icon = item.icon;
                          const idx = sectionStartIndex + itemIndex;
                          const isActive = selectedIndex === idx;
                          return (
                            <a
                              key={item.href + cat}
                              href={item.href}
                              className={`search-palette__result ${isActive ? 'search-palette__result--active' : ''}`}
                              onClick={(e) => {
                                e.preventDefault();
                                router.push(item.href);
                                setSearchOpen(false);
                              }}
                              onMouseEnter={() => setSelectedIndex(idx)}
                              style={{ animationDelay: `${idx * 0.02}s` }}
                            >
                              <span className="search-palette__result-icon-wrap">
                                <Icon className="search-palette__result-icon" aria-hidden="true" />
                              </span>
                              <span className="search-palette__result-content">
                                <span className="search-palette__result-label">
                                  {highlightText(item.label, searchQuery)}
                                </span>
                                <span className="search-palette__result-desc">
                                  {highlightText(item.desc, searchQuery)}
                                </span>
                              </span>
                              <ArrowRight className="search-palette__result-arrow" aria-hidden="true" />
                            </a>
                          );
                        })}
                      </div>
                    );
                  });
                })()}
              </div>

              {/* Empty state with suggestions */}
              {filteredResults.length === 0 && searchQuery.trim() && (
                <div className="search-palette__no-results">
                  <p className="search-palette__no-results-text">
                    No pages found for &quot;<strong>{searchQuery}</strong>&quot;
                    {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
                  </p>
                  <p className="search-palette__no-results-hint">Try searching for:</p>
                  <div className="search-palette__no-results-tags">
                    {[
                      { label: 'Sermons', href: '/sermons' },
                      { label: 'Events', href: '/events' },
                      { label: 'Giving', href: '/giving' },
                      { label: 'Baptism', href: '/baptism' },
                      { label: 'Youth', href: '/youth' },
                    ].map((tag) => (
                      <button
                        key={tag.label}
                        type="button"
                        className="search-palette__popular-tag"
                        onClick={() => {
                          router.push(tag.href);
                          setSearchOpen(false);
                        }}
                      >
                        {tag.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Keyboard Help Footer */}
            <div className="search-palette__footer">
              <span className="search-palette__footer-item">
                <kbd className="search-palette__kbd">↑↓</kbd> to navigate
              </span>
              <span className="search-palette__footer-item">
                <kbd className="search-palette__kbd">↵</kbd> to select
              </span>
              <span className="search-palette__footer-item">
                <kbd className="search-palette__kbd">esc</kbd> to close
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ MOBILE DRAWER ══════════════ */}
      {mobileOpen && (
        <>
          <div className={`drawer-overlay${seasonalHome ? ' drawer-overlay--seasonal' : ''}`} onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <aside
            id="mobile-navigation-drawer"
            className={`drawer${seasonalHome ? ' drawer--seasonal' : ''}`}
            aria-label="Mobile navigation"
            role="dialog"
            aria-modal="true"
            ref={drawerRef}
            tabIndex={-1}
          >

            {/* Drawer header */}
            <div className="drawer__head">
              <Link
                href="/"
                className="drawer__brand"
                onClick={() => setMobileOpen(false)}
                aria-label="NBCFC Home"
              >
                <span className="drawer__brand-orbit" aria-hidden="true">
                  <span className="drawer__brand-glow" />
                  <span className="drawer__brand-ring" />
                </span>
                <img
                  src={NBCFC_LOGO_SRC}
                  alt={NBCFC_LOGO_ALT}
                  className="drawer__brand-logo drawer__brand-logo--shimmer drawer__brand-logo--white"
                />
                <img
                  src={NBCFC_LOGO_SRC_BLACK}
                  alt=""
                  aria-hidden="true"
                  className="drawer__brand-logo drawer__brand-logo--shimmer drawer__brand-logo--black"
                />
                <span className="drawer__brand-flame" aria-hidden="true" />
              </Link>
              <button ref={drawerCloseRef} className="drawer__close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="drawer__close-icon" aria-hidden="true" />
              </button>
              <div className="drawer__head-rule" aria-hidden="true" />
            </div>

            {/* Scrollable nav */}
            <nav className="drawer__nav">
              {NAV_ITEMS.map((item, idx) => (
                <DrawerSection key={item.label} item={item} idx={idx} onClose={() => setMobileOpen(false)} isActive={isActive} />
              ))}

              {/* Primary drawer CTAs — visit first, then give */}
              <a href="/visit" className="drawer__visit" onClick={() => setMobileOpen(false)}>
                <MapPin size={16} aria-hidden="true" /> Plan a Visit
              </a>

              <a href="/giving" className="drawer__give" onClick={() => setMobileOpen(false)}>
                Give Online
              </a>

              {/* Extras */}
              <div className="drawer__extras">
                <a href="/nbcfc-cares" className="drawer__extra-link" onClick={() => setMobileOpen(false)}><MessageCircle size={15} /> Prayer Request</a>
                <a href="/privacy-policy" className="drawer__extra-link" onClick={() => setMobileOpen(false)}><FileText size={15} /> Privacy Policy</a>
                <a href="/kids-church-survey" className="drawer__extra-link" onClick={() => setMobileOpen(false)}><FileText size={15} /> Kids Church Survey</a>
              </div>

              {/* Contact & Socials Section */}
              <div className="drawer__contact">
                <h4 className="drawer__contact-heading">Get in Touch</h4>
                <div className="drawer__contact-items">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=5+Huckleberry+Road+Freeway+Park+Boksburg+South+Africa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="drawer__contact-item"
                  >
                    <MapPin className="drawer__contact-icon" size={16} />
                    <span className="drawer__contact-text">
                      5 Huckleberry Road, Freeway Park, Boksburg, 1459, South Africa
                    </span>
                  </a>
                  <a
                    href={DRAWER_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="drawer__contact-item drawer__contact-item--whatsapp"
                    aria-label={`Chat with NBCFC on WhatsApp at ${DRAWER_WHATSAPP_DISPLAY}`}
                  >
                    <WhatsAppIcon size={16} className="drawer__contact-icon drawer__contact-icon--whatsapp" />
                    <span className="drawer__contact-text">
                      <span className="drawer__contact-whatsapp-label">WhatsApp</span>
                      {DRAWER_WHATSAPP_DISPLAY}
                    </span>
                  </a>
                  <a href="mailto:admin@nbcfc.org.za" className="drawer__contact-item">
                    <Mail className="drawer__contact-icon" size={16} />
                    <span className="drawer__contact-text">admin@nbcfc.org.za</span>
                  </a>
                </div>

                {/* Social Media Links */}
                <div className="drawer__socials">
                  <a
                    href="https://www.facebook.com/nbcfccitychurch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="drawer__social-link"
                    aria-label="Facebook"
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href="https://www.instagram.com/Nbcfc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="drawer__social-link"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="https://www.youtube.com/@NBCFConline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="drawer__social-link"
                    aria-label="YouTube"
                  >
                    <Youtube size={18} />
                  </a>
                </div>
              </div>

              {/* Theme */}
              <div className="drawer__theme">
                <ThemeSwitcher />
              </div>
            </nav>
          </aside>
        </>
      )}
    </>
  );
}

/* ─── Drawer accordion section ─── */
function DrawerSection({ item, idx, onClose, isActive }) {
  const [open, setOpen] = useState(false);
  const [showAllLinks, setShowAllLinks] = useState(false);
  const sectionId = `drawer-section-${item.label.toLowerCase().replace(/\s+/g, '-')}`;
  const isLargeMenu = item.label === 'Get Connected';
  const menuOnly = item.menuOnly || !item.href || item.href === '#';
  const linkIsActive = typeof isActive === 'function' && isActive(item.href);
  const sectionIsActive =
    linkIsActive ||
    (Array.isArray(item.dropdown) && item.dropdown.some((sub) => typeof isActive === 'function' && isActive(sub.href)));

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen((prev) => !prev);
      if (!open) setShowAllLinks(false);
    }
  };

  if (!item.dropdown) {
    return (
      <a
        href={item.href}
        className={`drawer__link drawer__link--top${linkIsActive ? ' is-active' : ''}`}
        onClick={onClose}
        aria-current={linkIsActive ? 'page' : undefined}
        style={{ animationDelay: `${idx * 0.05}s` }}
      >
        {item.label}
        <ArrowRight className="drawer__link-arrow" aria-hidden="true" />
      </a>
    );
  }

  return (
    <div className="drawer__section" style={{ animationDelay: `${idx * 0.05}s` }}>
      <button
        type="button"
        className={`drawer__section-trigger${sectionIsActive ? ' is-active' : ''}`}
        onClick={() => {
          setOpen((prev) => !prev);
          if (open) setShowAllLinks(false);
        }}
        onKeyDown={handleTriggerKeyDown}
        aria-expanded={open}
        aria-controls={sectionId}
        aria-label={menuOnly ? `${item.label} menu` : undefined}
      >
        {item.label}
        <ChevronDown className={`drawer__section-chevron ${open ? 'drawer__section-chevron--open' : ''}`} aria-hidden="true" />
      </button>

      {open && isLargeMenu && !showAllLinks && (
        <div className="drawer__section-preview">
          <p className="drawer__section-preview-text">
            {item.dropdown.length} ways to connect — sermons, groups, events, and more.
          </p>
          <button
            type="button"
            className="drawer__view-all-btn"
            onClick={() => setShowAllLinks(true)}
            aria-expanded={showAllLinks}
            aria-controls={sectionId}
          >
            View all
            <ArrowRight className="drawer__view-all-icon" aria-hidden="true" />
          </button>
        </div>
      )}

      {open && (!isLargeMenu || showAllLinks) && (
        <div
          id={sectionId}
          className={`drawer__section-items ${isLargeMenu ? 'drawer__section-items--scrollable' : ''}`}
          role="region"
          aria-label={`${item.label} links`}
        >
          {item.dropdown.map((sub) => {
            const Icon = sub.icon;
            return (
              <a
                key={sub.href}
                href={sub.href}
                className={`drawer__sub-link${typeof isActive === 'function' && isActive(sub.href) ? ' is-active' : ''}`}
                onClick={onClose}
                aria-current={typeof isActive === 'function' && isActive(sub.href) ? 'page' : undefined}
              >
                <Icon className="drawer__sub-icon" aria-hidden="true" />
                {sub.label}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
