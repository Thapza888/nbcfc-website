import React from 'react';
import { Metadata } from 'next';
import Baptism from '../../views/Baptism/Baptism';

export const metadata: Metadata = {
    title: 'Baptism | New Beginnings Christian Family Church',
    description:
        'Take the next step in your faith with water baptism at NBCFC. A public declaration of your trust in Jesus Christ.',
};

export default function Page() {
    return <Baptism />;
}
