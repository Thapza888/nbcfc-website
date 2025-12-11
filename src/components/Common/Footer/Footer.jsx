import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <p className="footer__text">&copy; {new Date().getFullYear()} NBCFC. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
