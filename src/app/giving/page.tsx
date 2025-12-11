// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Giving from '../../pages/Giving/Giving';

export const metadata: Metadata = {
  title: 'Giving • NBCFC',
  description: 'Support the NBCFC mission through your generosity.',
};

export default function GivingPage() {
  return <Giving />;
}
