import React from 'react';
import { Metadata } from 'next';
import WorshipPageClient from './WorshipPageClient';
import WorshipEngineLoader from './WorshipEngineLoader';

export const metadata: Metadata = {
  title: 'NBCFC Worship • Albums & Music',
  description:
    "Experience the heart of NBCFC through our worship music. From Johannesburg, South Africa—revealing God's glory through praise and worship with signs, wonders, and miracles.",
};

export default function Page() {
  return (
    <>
      <WorshipPageClient />
      <WorshipEngineLoader />
    </>
  );
}
