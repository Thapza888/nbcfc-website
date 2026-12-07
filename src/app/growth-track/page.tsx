import React from 'react';
import { Metadata } from 'next';
import NextSteps from '../../pages/NextSteps/NextSteps';

export const metadata: Metadata = {
    title: 'Growth Track | New Beginnings Christian Family Church',
    description:
        'Discover your purpose and take your next step with NBCFC Growth Track. Learn more about how to connect, grow, and serve.',
};

export default function Page() {
    return <NextSteps />;
}
