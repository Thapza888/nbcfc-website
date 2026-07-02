// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Streaming from '../../pages/Streaming/Streaming';

export const metadata: Metadata = {
  title: 'Streaming • NBCFC',
  description: 'Join NBCFC live streams and full experiences.',
};

export default function StreamingPage() {
  return <Streaming />;
}
