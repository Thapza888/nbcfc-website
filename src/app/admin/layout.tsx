// /admin — server-rendered shell. The login page lives at /admin/login, the
// operational surface at /admin/pledge. Layout itself does NOT enforce auth —
// each route below renders either an auth-gated page or the login form.

import React from 'react';

export const metadata = {
  title: 'Admin • NBCFC',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: 'var(--bg-primary)',
        minHeight: '100vh',
        color: 'var(--text-primary)',
      }}
    >
      {children}
    </div>
  );
}
