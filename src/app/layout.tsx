// Programmer by Thapza
import React from 'react';
import Script from 'next/script';
import { Metadata } from 'next';
import Header from '../components/Common/Header/Header';
import Footer from '../components/Common/Footer/Footer';
import BackToTop from '../components/Common/BackToTop/BackToTop';
import WebsiteFeedbackFab from '../components/Common/WebsiteFeedback/WebsiteFeedbackFab';
import SeasonalScope from '../components/SeasonalScope/SeasonalScope';
import SmoothScroll from '../components/SmoothScroll';
import { CHRISTMAS_HERO, HERO_VIDEO_SRC } from '../components/Hero/heroVariant';

import { ThemeProvider } from '../contexts/ThemeContext';
import { themeInitScript } from '../lib/theme-init';
import { getLocalBusinessSchema, serializeJsonLd } from './lib/structured-data';
import { poppins, rootFontClassName } from './lib/fonts';
import '../styles/variables.css';
import '../styles/global.css';

export const metadata: Metadata = {
  title: 'NBCFC - New Beginnings Christian Family Church',
  description: 'NBCFC – sermons, streaming, locations, giving, groups, events, and more. A life-giving church in the East Rand helping people encounter God, live in freedom, discover their purpose and make a difference.',
  keywords: 'church, christian, fellowship, sermons, events, giving, Boksburg, South Africa',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={rootFontClassName} suppressHydrationWarning>
      <head>
        {!CHRISTMAS_HERO && (
          <link
            rel="preload"
            as="video"
            href={HERO_VIDEO_SRC}
            type="video/mp4"
          />
        )}
        <link
          rel="preload"
          href="/fonts/Legothick.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/SoccerLeagueCollege.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/SoccerLeagueCollege-Italic.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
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
            {/* scope stops below the Header, reaches <main> and <Footer> — DESIGN.md §11.6 */}
            <SeasonalScope>
              <main>{children}</main>
              <Footer />
            </SeasonalScope>
            <BackToTop />
            <WebsiteFeedbackFab />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
