// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Sermons from '../../pages/Sermons/Sermons';

export const metadata: Metadata = {
  title: 'Sermons • NBCFC',
  description: 'Experience EPIC teaching and powerful messages that will transform your life.',
};

export default function SermonsPage() {
  return <Sermons />;
}
