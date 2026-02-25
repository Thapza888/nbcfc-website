import React from 'react';
import { Metadata } from 'next';
import Youth from '../../pages/Youth/Youth';

export const metadata: Metadata = {
  title: '418 Youth • NBCFC',
  description: '418 Youth at NBCFC — ages 12–18. Fridays 7:00 PM. Discover your identity in Christ, grow in faith, and do life together.',
  keywords: '418 Youth, youth ministry, NBCFC, Boksburg, teenagers, youth group, Next Gen',
};

export default function YouthPage() {
  return <Youth />;
}
