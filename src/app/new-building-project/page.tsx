import React from 'react';
import { Metadata } from 'next';
import NewBuilding from '../../pages/NewBuilding/NewBuilding';

export const metadata: Metadata = {
    title: 'New Building Project • NBCFC',
    description:
        'Partner with NBCFC as we build for the next generation. Give toward our new building project and create a lasting home for our church family and community.',
};

export default function Page() {
    return <NewBuilding />;
}
