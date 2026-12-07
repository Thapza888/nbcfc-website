import React from 'react';
import { Metadata } from 'next';
import NewBuilding from '../../pages/NewBuilding/NewBuilding';

export const metadata: Metadata = {
    title: 'New Building Project | New Beginnings Christian Family Church',
    description:
        'Partner with NBCFC as we build for the next generation. Give toward our new building project and create a lasting home for our church family and community.',
};

// Rendered per request so the nonce in the Content-Security-Policy actually
// reaches the HTML. A prerendered page is built before any request exists, so it
// cannot carry a nonce — and a nonce policy without the nonce blocks every
// inline script on the page. This route is in the strict policy group in
// `middleware.ts` because the pledge form collects personal information.
export const dynamic = 'force-dynamic';

export default function Page() {
    return <NewBuilding />;
}
