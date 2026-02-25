import React from 'react';
import Link from 'next/link';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <nav className="footer__links" aria-label="Footer links">
          <Link href="/disclaimer" className="footer__link">Disclaimer</Link>
        </nav>
        <p className="footer__text">&copy; {new Date().getFullYear()} NBCFC. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
