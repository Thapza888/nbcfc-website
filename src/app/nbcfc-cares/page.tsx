import React from 'react';
import { Metadata } from 'next';
import NbcfcCares from '../../pages/nbcfc-cares/NbcfcCares';

export const metadata: Metadata = {
    title: 'NBCFC Cares | New Beginnings Christian Family Church',
    description: 'Need prayer, pastoral care, or practical support? NBCFC Cares is here for you. Submit a request and our team will follow up.',
    keywords: 'care, prayer request, pastoral care, support, NBCFC',
};

export default function Page() {
    return <NbcfcCares />;
}
