// Programmer by Thapza
// NBCFC Next.js Configuration
const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    loader: 'custom',
    loaderFile: './cloudinary-loader.js',
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'images.squarespace-cdn.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
    ],
    domains: ['i.postimg.cc'],
  },
  // Fix workspace root warning - use absolute path
  outputFileTracingRoot: path.join(__dirname),
  // Disable ESLint during build for faster deployment
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Warning: Dangerously allow production builds to successfully complete even if
    // your project has type errors. This is not recommended.
    ignoreBuildErrors: true,
  },
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/manifest.json', destination: '/manifest.webmanifest', permanent: false },
      { source: '/new-believer', destination: '/new-believers', permanent: true },
      { source: '/newbelievers', destination: '/new-believers', permanent: true },
      { source: '/NewBelievers', destination: '/new-believers', permanent: true },
      { source: '/SeriesDiscussionsSurvey', destination: '/Beyond-survey', permanent: true },
    ];
  },
}

module.exports = nextConfig;
