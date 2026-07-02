import React from 'react';
import { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import { inter } from '../lib/fonts';
import Youth from '../../pages/Youth/Youth';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '418 Youth | NBCFC',
  description:
    '418 Youth is the youth ministry of NBCFC. A place where young people (12-18) discover their identity in Christ, grow in faith, and do life together.',
  keywords: '418 Youth, youth ministry, NBCFC, Boksburg, teenagers, youth group, Next Gen',
};

export default function YouthPage() {
  return (
    <div className={`${outfit.variable} ${inter.className}`}>
      <Youth />
    </div>
  );
}
