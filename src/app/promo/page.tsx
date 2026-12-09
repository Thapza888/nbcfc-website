import React from 'react';
import { Metadata } from 'next';
import PromoConference from '../../views/PromoConference/PromoConference';

export const metadata: Metadata = {
  title: 'Beyond Conference • NBCFC',
  description:
    'The Beyond Conference has concluded. Watch this space for details on Beyond Conference 2026 — same heart, greater move.',
  openGraph: {
    title: 'Beyond Conference • NBCFC',
    description: 'The Beyond Conference has concluded. Stay tuned for 2026.',
    images: [
      {
        url: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1778500259/Gemini_Generated_Image_gt0x59gt0x59gt0x_molbxf.png',
        width: 1200,
        height: 630,
        alt: 'Beyond Conference at NBCFC',
      },
    ],
  },
};

export default function PromoPage() {
  return <PromoConference />;
}
