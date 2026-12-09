import React from 'react';
import { Metadata } from 'next';
import Giving from '../../views/Giving/Giving';

export const metadata: Metadata = {
  title: 'Give Online | New Beginnings Christian Family Church',
  description: 'Support the NBCFC mission through your generosity. Give online, by EFT, or in person. Your giving helps ministries, outreach, and the church.',
  keywords: 'give, giving, donate, NBCFC, Boksburg, church, EFT, SnapScan, PayFast, online giving, annual report',
};

export default function GivingPage() {
  return <Giving />;
}
