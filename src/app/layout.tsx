// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Header from '../components/Common/Header/Header';
import Footer from '../components/Common/Footer/Footer';
import { ThemeProvider } from '../contexts/ThemeContext';
import '../styles/variables.css';
import '../styles/global.css';

export const metadata: Metadata = {
  title: 'NBCFC - New Beginnings Christian Family Church',
  description: 'NBCFC – sermons, streaming, locations, giving, groups, events, and more. A church family helping people Encounter God, Live in Freedom, Discover their Purpose & Make a Difference.',
  keywords: 'church, christian, fellowship, sermons, events, giving, Boksburg, South Africa',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // #region agent log
  if (typeof window !== 'undefined') {
    fetch('http://127.0.0.1:7243/ingest/813e382a-aa81-4bc3-9e44-76fc78d81f51', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'layout.tsx:21', message: 'RootLayout render - client side', data: {}, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: 'B' }) }).catch(() => { });
  }
  // #endregion
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <div className="app">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
