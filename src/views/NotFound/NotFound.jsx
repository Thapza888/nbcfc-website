/* =====================================
   NotFound Page Component
   Purpose: 404 route fallback with brand-aligned styling
   Scope: pages/NotFound only
   Note: Programmer  by Thapza
   ===================================== */
import React from 'react';
import Link from 'next/link';
import './NotFound.css';

/**
 * Where a visitor can go instead. Every label is a word the site already uses
 * ("Home" in "Back to Home", "Plan a Visit" in the header, the page titles of
 * /sermons, /events and /giving), so this list adds no new vocabulary to the
 * brand beyond the heading above it.
 */
const ELSEWHERE = [
  { href: '/', label: 'Home' },
  { href: '/visit', label: 'Plan a Visit' },
  { href: '/sermons', label: 'Sermons' },
  { href: '/events', label: 'Events' },
  { href: '/giving', label: 'Give' },
];

function NotFound() {
  return (
    <main className="notfound" role="main" aria-labelledby="notfound-title">
      <div className="notfound__container">
        <div className="notfound__message">
          {/* The numeral is the page's one display object. Announcing it would
              only add "four hundred and four" before "Page not found", which
              says the same thing twice, so it is hidden from assistive tech. */}
          <span className="notfound__code" aria-hidden="true">404</span>
          <h1 id="notfound-title" className="notfound__title">Page not found</h1>
          <p className="notfound__subtitle">The page you’re looking for doesn’t exist or has been moved.</p>
          <Link href="/" className="notfound__link" aria-label="Back to Home">Back to Home</Link>
        </div>

        <nav className="notfound__index" aria-labelledby="notfound-index-label">
          <span id="notfound-index-label" className="notfound__index-label">Popular pages</span>
          <ol className="notfound__index-list">
            {ELSEWHERE.map(({ href, label }, index) => (
              <li key={href} className="notfound__index-item">
                <Link href={href} className="notfound__index-link">
                  <span className="notfound__index-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="notfound__index-text">{label}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </main>
  );
}

export default NotFound;
