// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import NextSteps from '../../pages/NextSteps/NextSteps';

export const metadata: Metadata = {
  title: 'Growth Track - NBCFC',
  description: 'Complete the Growth Track: our three-part experience to grow in your relationship with God, discover your gifts, and become a member of NBCFC.',
  keywords: 'growth track, faith journey, become a member, discover your design, join a team, NBCFC',
};

export default function GrowthTrackPage() {
  return (
    <div className="next-steps-page growth-track-page">
      <NextSteps />
    </div>
  );
}