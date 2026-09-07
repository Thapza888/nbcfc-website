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
import { getLocalBusinessSchema, serializeJsonLd } from './lib/structured-data';
import { poppins, rootFontClassName } from './lib/fonts';
import '../styles/variables.css';
import '../styles/global.css';

export const metadata: Metadata = {
  title: 'NBCFC - New Beginnings Christian Family Church',
  description: 'NBCFC – sermons, streaming, locations, giving, groups, events, and more. A church family helping people Encounter God, Live in Freedom, Discover their Purpose & Make a Difference.',
  keywords: 'church, christian, fellowship, sermons, events, giving, Boksburg, South Africa',
};

const themeInitScript = `(function(){try{var k='nbcfc-theme';var t=localStorage.getItem(k);var el=document.documentElement;el.classList.remove('light','dark');if(t==='light'){el.classList.add('light');}else{el.classList.add('dark');}}catch(_){try{document.documentElement.classList.add('dark');}catch(__){}}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={rootFontClassName} suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="video"
          href="/hero-timeline.mp4"
          type="video/mp4"
        />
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
        <Script id="mcpa-analytics" strategy="afterInteractive">
          {`(function(){var s=document.createElement('script');s.async=true;s.dataset.site='s7jdmasa';s.src='https://t.mcp-analytics.com/script.js';document.head.appendChild(s);})();`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getLocalBusinessSchema()),
          }}
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0a0a0a" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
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
