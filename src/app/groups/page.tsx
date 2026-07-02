// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Groups from '../../pages/Groups/Groups';

export const metadata: Metadata = {
  title: 'Groups • NBCFC',
  description: 'Join an NBCFC group and build community.',
};

export default function GroupsPage() {
  return <Groups />;
}
