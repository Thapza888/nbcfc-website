// Programmer by Thapza
// NBCFC Next.js Configuration
const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true
  },
  // Fix workspace root warning - use absolute path
  outputFileTracingRoot: path.join(__dirname),
}

module.exports = nextConfig