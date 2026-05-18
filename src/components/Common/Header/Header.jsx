'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Menu, X, Search, ChevronDown, Home, Info, UserCheck, BookOpen,
  Phone, Users, Calendar, PlayCircle, Heart, MessageCircle,
  FileText, Globe, Music, MapPin, Zap, ArrowRight, Moon, Sun, Building2, Droplets, Sparkles
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import './Header.css';

/* ─── nav structure ─── */
const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    dropdown: [
      { label: 'Our Pastors', href: '/about/pastors', icon: UserCheck, desc: 'Meet our leadership team' },
      { label: 'Our Story', href: '/about/story', icon: BookOpen, desc: 'The NBCFC journey' },
      { label: 'Bible Institute', href: '/supernatural-bible-institute', icon: Zap, desc: 'Supernatural Bible Institute' },
      { label: 'Contact Us', href: '/contact', icon: Phone, desc: 'Get in touch with us' },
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
    label: 'Get Connected',
    href: '#',
    dropdown: [
      { label: 'New Believers', href: '/new-believers', icon: Sparkles, desc: 'Welcome & next steps' },
      { label: 'Small Groups', href: '/small-groups', icon: Users, desc: 'Community & fellowship' },
      { label: 'Growth Track', href: '/growth-track', icon: ArrowRight, desc: 'Discover your purpose' },
      { label: 'Sermons', href: '/sermons', icon: PlayCircle, desc: 'Watch & listen' },
      { label: 'Events', href: '/events', icon: Calendar, desc: 'Upcoming events' },
      { label: 'NBCFC Worship', href: '/worship', icon: Music, desc: 'Our worship music' },
      { label: 'Baptism', href: '/baptism', icon: Droplets, desc: 'Water baptism' },
      { label: 'NBCFC Cares', href: '/nbcfc-cares', icon: Heart, desc: 'Care requests and support' },
    ],
  },
  { label: 'New Building', href: '/new-building-project' },
];

/* ─── quick links for search palette ─── */
const QUICK_LINKS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'New Believers', href: '/new-believers', icon: Sparkles },
  { label: 'Sermons', href: '/sermons', icon: PlayCircle },
  { label: 'Growth Track', href: '/growth-track', icon: ArrowRight },
  { label: 'Small Groups', href: '/small-groups', icon: Users },
  { label: 'New Building Project', href: '/new-building-project', icon: Building2 },
  { label: 'NBCFC Kids', href: '/kids', icon: Users },
  { label: 'Baptism', href: '/baptism', icon: Droplets },
  { label: 'Giving', href: '/giving', icon: Heart },
  { label: '418 Youth', href: '/youth', icon: Calendar },
  { label: 'Events', href: '/events', icon: Calendar },
  { label: 'Beyond Conference', href: '/promo', icon: Calendar },
  { label: 'Contact', href: '/contact', icon: Phone },
  { label: 'Our Pastors', href: '/about/pastors', icon: UserCheck },
];



export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const dropdownTimer = useRef(null);
  const searchInputRef = useRef(null);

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

  /* focus search input when palette opens */
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 50);
    else setSearchQuery('');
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

  /* filtered search results */
  const searchResults = searchQuery.trim()
    ? QUICK_LINKS.filter(l => l.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : QUICK_LINKS;

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : 'header--top'}`} role="banner">
        <div className="header__container">

          {/* ── LEFT: hamburger + logo ── */}
          <div className="header__left">
            <button
              className="header__hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <span className="header__hamburger-bar" />
              <span className="header__hamburger-bar" />
              <span className="header__hamburger-bar" />
            </button>

            <a href="/" className="header__logo" aria-label="NBCFC Home">
              <img
                src="https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_limit,w_96/v1742385115/logo_white_500x500_transparent_zbgcp0.png"
                alt="NBCFC Logo"
                className="header__logo-img"
              />
            </a>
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
                  <a
                    href={item.href}
                    className={`header__nav-link ${isActive(item.href) && item.href !== '#' ? 'header__nav-link--active' : ''}`}
                    aria-haspopup="true"
                    aria-expanded={activeDropdown === item.label}
                  >
                    {item.label}
                    <ChevronDown className={`header__nav-chevron ${activeDropdown === item.label ? 'header__nav-chevron--open' : ''}`} />
                  </a>

                  {/* Mega menu */}
                  <div className={`header__mega ${activeDropdown === item.label ? 'header__mega--open' : ''}`} role="menu">
                    <div className="header__mega-grid">
                      {item.dropdown.map((sub) => {
                        const Icon = sub.icon;
                        return (
                          <a key={sub.label} href={sub.href} className="header__mega-item" role="menuitem">
                            <span className="header__mega-icon-wrap">
                              <Icon className="header__mega-icon" />
                            </span>
                            <span className="header__mega-text">
                              <span className="header__mega-label">{sub.label}</span>
                              <span className="header__mega-desc">{sub.desc}</span>
                            </span>
                            <ArrowRight className="header__mega-arrow" />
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
              className="header__search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
            >
              <Search className="header__search-icon" />
              <span className="header__search-label">Search</span>
              <kbd className="header__search-kbd">⌘K</kbd>
            </button>

            <ThemeSwitcher />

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
              <Search className="search-palette__icon" />
              <input
                ref={searchInputRef}
                type="text"
                className="search-palette__input"
                placeholder="Search pages, sermons, events…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search"
              />
              {searchQuery && (
                <button className="search-palette__clear" onClick={() => setSearchQuery('')} aria-label="Clear search">
                  <X className="search-palette__clear-icon" />
                </button>
              )}
              <kbd className="search-palette__esc">ESC</kbd>
            </div>

            <div className="search-palette__results">
              <p className="search-palette__hint">{searchQuery ? 'Results' : 'Quick Links'}</p>
              {searchResults.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="search-palette__result"
                    onClick={() => setSearchOpen(false)}
                    style={{ animationDelay: `${i * 0.03}s` }}
                  >
                    <span className="search-palette__result-icon-wrap">
                      <Icon className="search-palette__result-icon" />
                    </span>
                    <span className="search-palette__result-label">{item.label}</span>
                    <ArrowRight className="search-palette__result-arrow" />
                  </a>
                );
              })}
              {searchResults.length === 0 && (
                <p className="search-palette__no-results">No pages found for "{searchQuery}"</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ MOBILE DRAWER ══════════════ */}
      {mobileOpen && (
        <>
          <div className="drawer-overlay" onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <aside className="drawer" aria-label="Mobile navigation" role="dialog" aria-modal="true">

            {/* Drawer header */}
            <div className="drawer__head">
              <img
                src="https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_limit,w_96/v1742385115/logo_white_500x500_transparent_zbgcp0.png"
                alt="NBCFC"
                className="drawer__logo"
              />
              <span className="drawer__title">NBCFC</span>
              <button className="drawer__close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="drawer__close-icon" />
              </button>
            </div>

            {/* Scrollable nav */}
            <nav className="drawer__nav">
              {NAV_ITEMS.map((item, idx) => (
                <DrawerSection key={item.label} item={item} idx={idx} onClose={() => setMobileOpen(false)} />
              ))}
              <a
                href="/promo"
                className="drawer__link drawer__link--top"
                onClick={() => setMobileOpen(false)}
                style={{ animationDelay: `${NAV_ITEMS.length * 0.05}s` }}
              >
                Beyond Conference
                <ArrowRight className="drawer__link-arrow" />
              </a>

              {/* Give CTA */}
              <a href="/giving" className="drawer__give" onClick={() => setMobileOpen(false)}>
                Give Online
              </a>

              {/* Extras */}
              <div className="drawer__extras">
                <a href="/nbcfc-cares" className="drawer__extra-link" onClick={() => setMobileOpen(false)}><MessageCircle size={15} /> Prayer Request</a>
                <a href="/privacy-policy" className="drawer__extra-link" onClick={() => setMobileOpen(false)}><FileText size={15} /> Privacy Policy</a>
                <a href="/SeriesDiscussionsSurvey" className="drawer__extra-link font-bold text-nbcfc-primary" onClick={() => setMobileOpen(false)}><FileText size={15} /> Survey Closed</a>
                <a href="/visit" className="drawer__extra-link" onClick={() => setMobileOpen(false)}><MapPin size={15} /> Visit Us</a>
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
function DrawerSection({ item, idx, onClose }) {
  const [open, setOpen] = useState(false);

  if (!item.dropdown) {
    return (
      <a
        href={item.href}
        className="drawer__link drawer__link--top"
        onClick={onClose}
        style={{ animationDelay: `${idx * 0.05}s` }}
      >
        {item.label}
        <ArrowRight className="drawer__link-arrow" />
      </a>
    );
  }

  return (
    <div className="drawer__section" style={{ animationDelay: `${idx * 0.05}s` }}>
      <button className="drawer__section-trigger" onClick={() => setOpen(!open)} aria-expanded={open}>
        {item.label}
        <ChevronDown className={`drawer__section-chevron ${open ? 'drawer__section-chevron--open' : ''}`} />
      </button>
      {open && (
        <div className="drawer__section-items">
          {item.dropdown.map((sub) => {
            const Icon = sub.icon;
            return (
              <a key={sub.href} href={sub.href} className="drawer__sub-link" onClick={onClose}>
                <Icon className="drawer__sub-icon" />
                {sub.label}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
