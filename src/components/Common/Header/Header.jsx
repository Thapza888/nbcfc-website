'use client';

import React, { useState, useEffect } from 'react';
import { Menu, Search, ChevronDown, Home, Info, UserCheck, BookOpen, Phone, Users, Calendar, PlayCircle, CreditCard, MapPin, Heart, MessageCircle, FileText, Globe, Music } from 'lucide-react';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import './Header.css';

function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [focusIndex, setFocusIndex] = useState(-1);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('drawer-open');
    } else {
      document.body.classList.remove('drawer-open');
    }
    
    // Cleanup on unmount
    return () => {
      document.body.classList.remove('drawer-open');
    };
  }, [mobileOpen]);

  const handleMouseEnter = (dropdown) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const closeDrawer = () => {
    setMobileOpen(false);
  };

  return (
    <header className="header" role="banner">
      <div className="header__container container">
        <div className="header__left">
          <button 
            aria-label="Open menu" 
            className="header__menu-button" 
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
          >
            <Menu className="header__menu-icon" />
          </button>
          <img src="https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_limit,w_96/v1742385115/logo_white_500x500_transparent_zbgcp0.png" alt="NBCFC Logo" className="header__logo-image" />
        </div>
        <div className="header__right">
          <div className="header__search-bar">
            <Search className="header__search-icon" />
            <input type="text" placeholder="Search" className="header__search-input" />
          </div>
          <ThemeSwitcher />
          <nav className="header__nav" role="navigation" aria-label="Primary">
            <a href="/" className="header__nav-link">Home</a>

            <div
              className="header__nav-dropdown"
              onMouseEnter={() => handleMouseEnter('about')}
              onMouseLeave={handleMouseLeave}
              onKeyDown={(e) => {
                if (activeDropdown === 'about') {
                  const items = 4;
                  if (e.key === 'ArrowDown') { e.preventDefault(); setFocusIndex((i) => (i + 1) % items); }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setFocusIndex((i) => (i - 1 + items) % items); }
                  if (e.key === 'Escape') { setActiveDropdown(null); setFocusIndex(-1); }
                }
              }}
            >
              <a href="/about" className="header__nav-link header__nav-dropdown-trigger" aria-haspopup="true" aria-expanded={activeDropdown === 'about'}>
                About <ChevronDown className="header__dropdown-icon" />
              </a>
              {activeDropdown === 'about' && (
                <div className="header__mega" role="menu" aria-label="About submenu">
                  <div className="header__mega-col">
                    <a href="/about/pastors" className="header__dropdown-item" tabIndex={focusIndex === 0 ? 0 : -1}>Our Pastors</a>
                    <a href="/about/story" className="header__dropdown-item" tabIndex={focusIndex === 1 ? 0 : -1}>Our Story</a>
                  </div>
                  <div className="header__mega-col">
                    <a href="/about/bible-school" className="header__dropdown-item" tabIndex={focusIndex === 2 ? 0 : -1}>Supernatural Bible School</a>
                    <a href="/contact" className="header__dropdown-item" tabIndex={focusIndex === 3 ? 0 : -1}>Contact Us</a>
                  </div>
                </div>
              )}
            </div>

            <div
              className="header__nav-dropdown"
              onMouseEnter={() => handleMouseEnter('nextgen')}
              onMouseLeave={handleMouseLeave}
              onKeyDown={(e) => {
                if (activeDropdown === 'nextgen') {
                  const items = 2;
                  if (e.key === 'ArrowDown') { e.preventDefault(); setFocusIndex((i) => (i + 1) % items); }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setFocusIndex((i) => (i - 1 + items) % items); }
                  if (e.key === 'Escape') { setActiveDropdown(null); setFocusIndex(-1); }
                }
              }}
            >
              <a href="/groups" className="header__nav-link header__nav-dropdown-trigger" aria-haspopup="true" aria-expanded={activeDropdown === 'nextgen'}>
                Next Gen <ChevronDown className="header__dropdown-icon" />
              </a>
              {activeDropdown === 'nextgen' && (
                <div className="header__mega" role="menu" aria-label="Next Gen submenu">
                  <div className="header__mega-col">
                    <a href="/groups" className="header__dropdown-item" tabIndex={focusIndex === 0 ? 0 : -1}>NBCFC Kids</a>
                    <a href="/events" className="header__dropdown-item" tabIndex={focusIndex === 1 ? 0 : -1}>418 Youth</a>
                  </div>
                </div>
              )}
            </div>

            <a href="/giving" className="header__nav-link">Giving</a>
          </nav>

        </div>
      </div>
      {mobileOpen && (
        <>
          <div className="header__overlay" onClick={closeDrawer} />
          <aside className="header__drawer" aria-label="Mobile navigation">
            <div className="header__drawer-header">
              <span>NBCFC Menu</span>
              <button className="header__drawer-close" onClick={closeDrawer} aria-label="Close menu">✕</button>
            </div>
            <nav className="header__drawer-nav">
              {/* Main Navigation */}
              <div className="nav-section">
                <h3 className="nav-section-title">Main</h3>
                <a href="/" className="header__drawer-link" onClick={closeDrawer}>
                  <Home className="header__drawer-icon" />
                  Home
                </a>
                <a href="/visit" className="header__drawer-link" onClick={closeDrawer}>
                  <MapPin className="header__drawer-icon" />
                  Visit
                </a>
                <a href="/about" className="header__drawer-link" onClick={closeDrawer}>
                  <Info className="header__drawer-icon" />
                  About
                </a>
                <a href="/about/pastors" className="header__drawer-link" onClick={closeDrawer}>
                  <UserCheck className="header__drawer-icon" />
                  Our Pastors
                </a>
                <a href="/about/story" className="header__drawer-link" onClick={closeDrawer}>
                  <BookOpen className="header__drawer-icon" />
                  Our Story
                </a>
                <a href="/about/bible-school" className="header__drawer-link" onClick={closeDrawer}>
                  <BookOpen className="header__drawer-icon" />
                  Supernatural Bible School
                </a>
                <a href="/contact" className="header__drawer-link" onClick={closeDrawer}>
                  <Phone className="header__drawer-icon" />
                  Contact Us
                </a>
              </div>

              {/* Next Gen */}
              <div className="nav-section">
                <h3 className="nav-section-title">Next Gen</h3>
                <a href="/groups" className="header__drawer-link" onClick={closeDrawer}>
                  <Users className="header__drawer-icon" />
                  NBCFC Kids
                </a>
                <a href="/events" className="header__drawer-link" onClick={closeDrawer}>
                  <Calendar className="header__drawer-icon" />
                  418 Youth
                </a>
              </div>

              {/* Ministries & Programs */}
              <div className="nav-section">
                <h3 className="nav-section-title">Ministries</h3>
                <a href="/small-groups" className="header__drawer-link" onClick={closeDrawer}>
                  <Users className="header__drawer-icon" />
                  Small Groups
                </a>
                <a href="/next-steps" className="header__drawer-link" onClick={closeDrawer}>
                  <MessageCircle className="header__drawer-icon" />
                  Growth Track
                </a>
                <a href="/events" className="header__drawer-link" onClick={closeDrawer}>
                  <Calendar className="header__drawer-icon" />
                  Events
                </a>
                <a href="/worship" className="header__drawer-link" onClick={closeDrawer}>
                  <Music className="header__drawer-icon" />
                  NBCFC Worship
                </a>
              </div>

              {/* Resources */}
              <div className="nav-section">
                <h3 className="nav-section-title">Resources</h3>
                <a href="/sermons" className="header__drawer-link" onClick={closeDrawer}>
                  <PlayCircle className="header__drawer-icon" />
                  Sermons
                </a>
                <a href="/giving" className="header__drawer-link" onClick={closeDrawer}>
                  <Heart className="header__drawer-icon" />
                  Give
                </a>
                <a href="/prayer" className="header__drawer-link" onClick={closeDrawer}>
                  <Heart className="header__drawer-icon" />
                  Prayer Request
                </a>
                <a href="/disclaimer" className="header__drawer-link" onClick={closeDrawer}>
                  <FileText className="header__drawer-icon" />
                  Disclaimer PDF
                </a>
                <a href="/privacy-policy" className="header__drawer-link" onClick={closeDrawer}>
                  <FileText className="header__drawer-icon" />
                  Privacy Policy
                </a>
              </div>

              {/* Connect */}
              <div className="nav-section">
                <h3 className="nav-section-title">Connect</h3>
                <a href="/social" className="header__drawer-link" onClick={closeDrawer}>
                  <Globe className="header__drawer-icon" />
                  Social Media
                </a>
                <a href="/newsletter" className="header__drawer-link" onClick={closeDrawer}>
                  <MessageCircle className="header__drawer-icon" />
                  PAIA Manual
                </a>
              </div>

              {/* Theme Switcher in Mobile Menu */}
              <div className="nav-section">
                <h3 className="nav-section-title">Settings</h3>
                <div className="header__drawer-theme-wrapper">
                  <ThemeSwitcher />
                </div>
              </div>
            </nav>
          </aside>
        </>
      )}
    </header>
  );
}

export default Header;
