// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import NextSteps from '../../pages/NextSteps/NextSteps';

export const metadata: Metadata = {
  title: 'Next Steps - NBCFC',
  description: 'Take your next steps in faith with NBCFC. Connect, grow, and serve with us.',
  keywords: 'next steps, faith journey, connect, grow, serve, NBCFC',
};

export default function NextStepsPage() {
  return (
    <div className="next-steps-page">
      <NextSteps />
    </div>
  );
}