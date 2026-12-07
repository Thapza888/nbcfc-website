// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import GroupsClosed from '../../pages/Groups/GroupsClosed';

/**
 * /small-groups — closed notice, not the landing page.
 *
 * Small groups closed after Quarter 4 (23 November 2026). The former landing
 * page (the `Groups` component) is no longer rendered here; this route now
 * shows a single friendly message. `/groups` still renders the landing page.
 * Owner decision, 2026-12-07: message only — every menu, footer and search
 * link to this route is kept and now lands on the notice.
 */
export const metadata: Metadata = {
    title: 'Small Groups | New Beginnings Christian Family Church',
    description:
        'Small groups at NBCFC are taking a break for now. The next launch will be announced here and on Church Center — you are always welcome at our Sunday services in the meantime.',
};

export default function Page() {
    return <GroupsClosed />;
}
