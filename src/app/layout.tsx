// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Header from '../components/Common/Header/Header';
import Footer from '../components/Common/Footer/Footer';
import '../styles/global.css';

export const metadata: Metadata = {
  title: 'NBCFC - New Birth Christian Fellowship Church',
  description: 'NBCFC – sermons, streaming, locations, giving, groups, events, and more.',
  keywords: 'church, christian, fellowship, sermons, events, giving',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="app">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
