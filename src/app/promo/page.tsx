import React from 'react';
import { Metadata } from 'next';
import PromoConference from '../../pages/PromoConference/PromoConference';

export const metadata: Metadata = {
  title: 'Special Nights • NBCFC',
  description:
    'Join NBCFC for three free evening gatherings (30 June–2 July, 7pm), kids conference (R100, ages 3+), and Youth Conference on Friday 3 July with Pastor Kabelo Mabalane (R100, 2pm & 7pm).',
  openGraph: {
    title: 'Beyond Conference • NBCFC',
    description: 'Three evenings together at NBCFC — open to everyone. Bring a friend and expect God to move.',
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
