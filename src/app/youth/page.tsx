import React from 'react';
import { Metadata } from 'next';
import Youth from '../../views/Youth/Youth';

export const metadata: Metadata = {
  title: '418 Youth | New Beginnings Christian Family Church',
  description:
    '418 Youth is the youth ministry of NBCFC. A place where young people (12-18) discover their identity in Christ, grow in faith, and do life together.',
  keywords: '418 Youth, youth ministry, NBCFC, Boksburg, teenagers, youth group, Next Gen',
};

export default function YouthPage() {
  return (
    <div>
      <Youth />
    </div>
  );
}
