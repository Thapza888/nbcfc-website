// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import About from '../../pages/About/About';

export const metadata: Metadata = {
  title: 'About • NBCFC',
  description: 'Learn about New Birth Christian Fellowship Church, our mission, values, and leadership.',
};

export default function AboutPage() {
  return <About />;
}
