import React from 'react';
import { Metadata } from 'next';
import Groups from '../../pages/Groups/Groups';

export const metadata: Metadata = {
    title: 'Small Groups • NBCFC',
    description:
        'Join a small group at NBCFC to connect, grow, and serve with others in community. Find your place and build meaningful relationships.',
};

export default function Page() {
    return <Groups />;
}
