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
  // Stop advertising the framework. `X-Powered-By: Next.js` was on every
  // response; it names the stack to anyone fingerprinting the site and buys
  // nothing. Verified present before the change and absent after, on the wire.
  poweredByHeader: false,
  // ESLint and TypeScript now gate the build. Both were `true` while the
  // codebase carried 79 lint errors and 12 type errors; both are at zero, so
  // the escape hatches come off and a regression fails the build instead of
  // shipping quietly. ESLint warnings do not fail the build, only errors do.
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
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
      // /streaming page removed (2026-12). The church streams live on YouTube,
      // so every existing "watch live" link now lands on the channel's live page.
      { source: '/streaming', destination: 'https://www.youtube.com/@NBCFConline/live', permanent: false },
    ];
  },
}

module.exports = nextConfig;
