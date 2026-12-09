// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import GroupsClosed from '../../views/Groups/GroupsClosed';

/**
 * /groups — the second URL that used to render the Groups landing page, and
 * the one the home-page Ministries card links to.
 *
 * Small groups closed after Quarter 4 (23 November 2026). Both /small-groups
 * and /groups now show the same closed notice. This route canonicalises to
 * /small-groups so the two identical pages do not compete as duplicate
 * content, and it is therefore left out of the sitemap.
 * Owner decision, 2026-12-07.
 */
export const metadata: Metadata = {
  title: 'Small Groups | New Beginnings Christian Family Church',
  description:
    'Small groups at NBCFC are taking a break for now. The next launch will be announced here and on Church Center — you are always welcome at our Sunday services in the meantime.',
  alternates: { canonical: '/small-groups' },
};

export default function GroupsPage() {
  return <GroupsClosed />;
}
