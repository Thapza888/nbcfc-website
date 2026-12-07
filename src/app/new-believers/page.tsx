import React from 'react';
import { Metadata } from 'next';
import NewBelievers from '../../components/NewBelievers/NewBelievers';

export const metadata: Metadata = {
    title: 'New Believers | New Beginnings Christian Family Church',
    description:
        'If you have decided to follow Jesus, we want to celebrate with you. Connect with us, get resources, and take your next steps at NBCFC.',
};

export default function Page() {
    return <NewBelievers />;
}
