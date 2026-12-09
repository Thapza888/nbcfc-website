// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import About from '../../views/About/About';

export const metadata: Metadata = {
  title: 'About Us | New Beginnings Christian Family Church',
  description: 'Learn about New Beginnings Christian Family Church (NBCFC), our mission, vision, values, and leadership. Located in Boksburg, South Africa.',
};

export default function AboutPage() {
  return <About />;
}
