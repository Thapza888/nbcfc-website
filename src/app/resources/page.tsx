import React from 'react';
import { Metadata } from 'next';
import Resources from '../../views/Resources/Resources';

export const metadata: Metadata = {
    title: 'Resources | New Beginnings Christian Family Church',
    description:
        'Explore resources from NBCFC — sermons, guides, devotionals, and tools to help you grow in your faith walk.',
};

// Refresh the page in the background every 5 minutes so a scheduled guide
// switches from "locked" to "downloadable" on the server too — not only in
// the browser. Without this the page is built once and the locked state is
// frozen until the next deploy.
export const revalidate = 300;

export default function ResourcesPage() {
    return <Resources />;
}
