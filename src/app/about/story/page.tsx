// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import OurStory from '../../../pages/OurStory/OurStory';

export const metadata: Metadata = {
  title: 'Our Story | New Beginnings Christian Family Church',
  description: 'Discover the story of New Beginnings Christian Family Church. From humble beginnings in 2004 to a growing church family in Boksburg, South Africa. Our vision, mission, and journey.',
};

export default function OurStoryPage() {
  return <OurStory />;
}
