// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Streaming from '../../pages/Streaming/Streaming';

export const metadata: Metadata = {
  title: 'Live Streaming | New Beginnings Christian Family Church',
  description: 'Watch NBCFC live online. Join our Sunday services and catch up on recent messages and full experiences from anywhere.',
};

export default function StreamingPage() {
  return <Streaming />;
}
