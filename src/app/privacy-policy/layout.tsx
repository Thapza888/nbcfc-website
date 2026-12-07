// Programmer by Thapza
//
// A route-level layout exists here purely to hold metadata. The page itself is
// a client component (`page.jsx`, "use client"), and Next.js does not allow a
// `metadata` export from a client component — but it does from a server
// layout that wraps it. This keeps the page's content untouched while giving
// /privacy-policy its own title instead of the site-wide default.
import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | New Beginnings Christian Family Church',
  description:
    'How New Beginnings Christian Family Church collects, uses, and protects your personal information when you visit nbcfc.co.za or interact with our ministry online.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
