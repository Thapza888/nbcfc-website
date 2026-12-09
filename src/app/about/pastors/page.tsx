// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Pastors from '../../../views/Pastors/Pastors';

export const metadata: Metadata = {
  title: 'Our Pastors | New Beginnings Christian Family Church',
  description: 'Meet the leadership of New Beginnings Christian Family Church. Dr Nicky van der Westhuizen, Ps Lillian van der Westhuizen, and our ministry team.',
  keywords: 'pastors, NBCFC, leadership, Boksburg, church',
};

export default function PastorsPage() {
  return <Pastors />;
}
