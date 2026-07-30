import React from 'react';
import Link from 'next/link';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <nav className="footer__links" aria-label="Footer links">
          <Link href="/small-groups" className="footer__link">Small Groups</Link>
          <Link href="/worship" className="footer__link">NBCFC Worship</Link>
          <Link href="/baptism" className="footer__link">Baptism</Link>
          <Link href="/growth-track" className="footer__link">Growth Track</Link>
          <Link href="/events" className="footer__link">Events</Link>
          <Link href="/resources" className="footer__link">Resources</Link>
          <Link href="/promo" className="footer__link">Beyond Conference</Link>
          <Link href="/contact" className="footer__link">Contact</Link>
          <Link href="/disclaimer" className="footer__link">Disclaimer</Link>
          <Link href="/privacy-policy" className="footer__link">Privacy Policy</Link>

        </nav>
        <p className="footer__text">&copy; {new Date().getFullYear()} NBCFC. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
