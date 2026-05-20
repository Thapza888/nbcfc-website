import React from 'react';
import { Metadata } from 'next';
import KidsPage from './KidsPage';

export const metadata: Metadata = {
    title: 'NBCFC Kids • NBCFC',
    description:
        'Discover NBCFC Kids – a safe, Lego-inspired environment where children encounter God, make friends, and build faith one brick at a time.',
};

export default function Page() {
    return <KidsPage />;
}
