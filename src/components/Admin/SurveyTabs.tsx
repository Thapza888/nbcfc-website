// The tab strip shared by the two survey inboxes under /admin/surveys.
//
// Each page says which tab it is, so this stays a server component: no state,
// no usePathname, nothing shipped to the browser. The active tab carries
// aria-current="page" so a screen reader announces the same thing the
// underline shows.

import React from 'react';
import Link from 'next/link';
import styles from './SurveyTabs.module.css';

type SurveyTabId = 'first-visit' | 'kids-church';

const TABS: ReadonlyArray<{ id: SurveyTabId; href: string; label: string }> = [
  { id: 'first-visit', href: '/admin/surveys', label: 'First Visit Survey' },
  { id: 'kids-church', href: '/admin/surveys/kids-church', label: 'Kids Church Survey' },
];

export default function SurveyTabs({ active }: { active: SurveyTabId }) {
  return (
    <nav className={styles.wrap} aria-label="Survey inboxes">
      <ul className={styles.list}>
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <li key={tab.id} className={styles.item}>
              <Link
                href={tab.href}
                className={isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                aria-current={isActive ? 'page' : undefined}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
