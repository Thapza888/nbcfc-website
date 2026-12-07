// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import StatementOfFaith from '../../pages/StatementOfFaith/StatementOfFaith';

export const metadata: Metadata = {
  title: 'Statement of Faith | New Beginnings Christian Family Church',
  description: 'Learn about the core beliefs that guide our faith and practice at New Beginnings Christian Family Church (NBCFC).',
};

export default function StatementOfFaithPage() {
  return <StatementOfFaith />;
}
