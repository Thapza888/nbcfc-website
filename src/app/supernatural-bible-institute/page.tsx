// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import SBI from '../../pages/SBI/SBI';

export const metadata: Metadata = {
  title: 'Supernatural Bible Institute | SBI — NBCFC',
  description: 'Supernatural Bible Institute (SBI) trains revivalists for ministry. Equipping men and women with biblical truth and practical ministry skills. Apply now.',
};

export default function SBIPage() {
  return <SBI />;
}
