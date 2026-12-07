import React from 'react';
import { Metadata } from 'next';
import Easter from '../../pages/Easter/Easter';

export const metadata: Metadata = {
    title: 'Easter at NBCFC | New Beginnings Christian Family Church',
    description:
        'Experience Easter at NBCFC – service times, what to expect, and how to invite your friends and family.',
};

export default function Page() {
    return <Easter />;
}
