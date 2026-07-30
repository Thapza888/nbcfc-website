import React from 'react';
import { Metadata } from 'next';
import Resources from '../../pages/Resources/Resources';

export const metadata: Metadata = {
    title: 'Resources | NBCFC',
    description:
        'Explore resources from NBCFC — sermons, guides, devotionals, and tools to help you grow in your faith walk.',
};

export default function ResourcesPage() {
    return <Resources />;
}
