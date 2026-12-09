'use client';

import { useEffect, useState } from 'react';
import WorshipModern from '../../components/WorshipModern/WorshipModern';
import { getWorshipCatalog } from '../../data/worshipCatalog';
import '../../views/Worship/Worship.css';

/**
 * Worship route client shell — imports WorshipModern in the app route tree
 * so Next does not wrap it in a legacy dynamic() Suspense boundary.
 */
export default function WorshipPageClient() {
  const [catalog, setCatalog] = useState(() => getWorshipCatalog());

  useEffect(() => {
    const refresh = () => setCatalog(getWorshipCatalog());
    const interval = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="worship-page worship-page--loaded">
      <WorshipModern catalog={catalog} />
    </div>
  );
}
