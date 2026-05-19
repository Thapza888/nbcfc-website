import React from 'react';
import { Metadata } from 'next';
import { cookies } from 'next/headers';
import NewBelievers from '../../components/NewBelievers/NewBelievers';
import NewBelieversGate from '../../components/NewBelievers/NewBelieversGate';
import { hasNewBelieversAccess } from '../../lib/newBelieversAuth';

export const metadata: Metadata = {
    title: 'New Believers • NBCFC',
    description:
        'If you have decided to follow Jesus, we want to celebrate with you. Connect with us, get resources, and take your next steps at NBCFC.',
    robots: {
        index: false,
        follow: false,
    },
};

export default async function Page() {
    const cookieStore = await cookies();
    const allowed = hasNewBelieversAccess(cookieStore);

    if (!allowed) {
        return <NewBelieversGate />;
    }

    return <NewBelievers />;
}
