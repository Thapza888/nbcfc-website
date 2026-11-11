/* =====================================
   NotFound Page Component
   Purpose: 404 route fallback with brand-aligned styling
   Scope: pages/NotFound only
   Note: Programmer  by Thapza
   ===================================== */
import React from 'react';
import Link from 'next/link';
import './NotFound.css';

function NotFound() {
  return (
    <main className="notfound" role="main" aria-labelledby="notfound-title">
      <div className="notfound-container">
        <h1 id="notfound-title" className="notfound-title">Page not found</h1>
        <p className="notfound-subtitle">The page you’re looking for doesn’t exist or has been moved.</p>
        <Link href="/" className="notfound-link" aria-label="Back to Home">Back to Home</Link>
      </div>
    </main>
  );
}

export default NotFound;
