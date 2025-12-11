// Programmer by Thapza
import React from 'react';

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-gray-900 flex items-center justify-center" role="main" aria-labelledby="notfound-title">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <h1 id="notfound-title" className="text-4xl md:text-6xl font-bold text-nbcfc-primary mb-3">
          Page not found
        </h1>
        <p className="text-gray-300 text-lg mb-7">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a 
          href="/" 
          className="inline-block bg-nbcfc-primary hover:bg-nbcfc-secondary text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5"
          aria-label="Back to Home"
        >
          Back to Home
        </a>
      </div>
    </main>
  );
}
