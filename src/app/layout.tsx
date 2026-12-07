// Programmer by Thapza
import React from 'react';
import Script from 'next/script';
import { Metadata } from 'next';
import Header from '../components/Common/Header/Header';
import Footer from '../components/Common/Footer/Footer';
import BackToTop from '../components/Common/BackToTop/BackToTop';
import WebsiteFeedbackFab from '../components/Common/WebsiteFeedback/WebsiteFeedbackFab';
import SmoothScroll from '../components/SmoothScroll';

import { ThemeProvider } from '../contexts/ThemeContext';
import { themeInitScript } from '../lib/theme-init';
import { getLocalBusinessSchema, serializeJsonLd } from './lib/structured-data';
import { poppins, rootFontClassName } from './lib/fonts';
import '../styles/variables.css';
import '../styles/global.css';

// The single 1200×630 share card, used site-wide unless a route supplies its
// own. Cropped from the homepage hero (`public/og-default.jpg`) so a page that
// is shared on WhatsApp, Facebook or X shows a real NBCFC photo and a title
// instead of a bare link. A route that defines its own `openGraph` replaces
// this object wholesale, so those routes carry their own image.
const SHARE_IMAGE = {
  url: '/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'New Beginnings Christian Family Church, Boksburg',
};

const SITE_DESCRIPTION =
  'NBCFC – sermons, streaming, locations, giving, groups, events, and more. A life-giving church in the East Rand helping people encounter God, live in freedom, discover their purpose and make a difference.';

export const metadata: Metadata = {
  // Absolute base for the relative URLs Next emits (canonical, og:image, …).
  metadataBase: new URL('https://www.nbcfc.co.za'),
  // Self-referencing canonical on every route: Next resolves './' against
  // metadataBase per page, so each route canonicalises to itself. Before this,
  // canonical was emitted on the sermon routes only — 36 public routes had none
  // while two hosts (www and non-www) were both advertised.
  alternates: { canonical: './' },
  title: 'NBCFC - New Beginnings Christian Family Church',
  description: SITE_DESCRIPTION,
  keywords: 'church, christian, fellowship, sermons, events, giving, Boksburg, South Africa',
  // Defaults for every route that does not set its own. No `title` or
  // `description` here on purpose: when they are omitted, Next derives
  // `og:title`/`og:description` (and the Twitter equivalents) from each page's
  // own `title`/`description`, so a shared /events link reads "Upcoming Events
  // | …" rather than the site-wide default. The image is the part a page can't
  // usefully derive, so it lives here.
  openGraph: {
    type: 'website',
    siteName: 'New Beginnings Christian Family Church',
    locale: 'en_ZA',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-default.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA" className={rootFontClassName} suppressHydrationWarning>
      <head>
        {/* No font preloads here, deliberately.
            Montserrat and Poppins arrive through `next/font` on <html>, which
            self-preloads. The only other faces in the tree are Soccer League
            College (+ italic) on the Supernatural Bible Institute page and
            Lego Thick on the Kids page. Preloading either in the root layout
            would put that fetch on the critical path of every route, including
            the ones that never paint them — which is exactly what happened
            before, with Chrome logging "preloaded but not used" on `/`. Each
            page's own stylesheet fetches its face, and only where it is
            actually painted. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Script
          id="mcpa-analytics"
          src="https://t.mcp-analytics.com/script.js"
          data-site="s7jdmasa"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getLocalBusinessSchema()),
          }}
        />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
        {/* app/manifest.ts emits the single canonical manifest link. */}
        <meta name="theme-color" content="#0a0a0a" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={poppins.className} suppressHydrationWarning>
        {process.env.NODE_ENV === 'production' ? (
          <Script src="/worker-registration.js" strategy="afterInteractive" />
        ) : null}
        <SmoothScroll />
        <ThemeProvider>
          <div className="app">
            <Header />
            <main>{children}</main>
            <Footer />
            <BackToTop />
            <WebsiteFeedbackFab />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
