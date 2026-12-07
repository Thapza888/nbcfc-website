// Programmer by Thapza
//
// A route-level layout exists here purely to hold metadata. The page itself is
// a client component (`page.jsx`, "use client"), and Next.js does not allow a
// `metadata` export from a client component — but it does from a server
// layout that wraps it. This keeps the page's content untouched while giving
// /disclaimer its own title instead of the site-wide default.
import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website Disclaimer | New Beginnings Christian Family Church',
  description:
    'The terms that apply to the information published on the New Beginnings Christian Family Church website. Content is provided for general information and is not professional advice.',
  alternates: { canonical: '/disclaimer' },
};

export default function DisclaimerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
