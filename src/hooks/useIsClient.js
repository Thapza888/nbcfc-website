'use client';

import { useSyncExternalStore } from 'react';

/** True only in the browser after hydration — server and first client paint stay false. */
export function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
