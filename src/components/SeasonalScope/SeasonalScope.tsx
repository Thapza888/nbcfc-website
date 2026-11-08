'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { SEASONAL_HOME } from '../Hero/heroVariant';

/**
 * Emits the `seasonal-scope` class on `/` and nowhere else (DESIGN.md §11.6).
 *
 * Why a wrapper and not a class on `<body>`: the scope must reach `<main>` and
 * the shared `<Footer>`, but must stop *below* the Header. `Header.css` consumes
 * `--text-primary`, `--text-secondary`, `--border-color`, `--bg-primary` and
 * `--nbcfc-primary` in 76 places, and those rules were authored for the dark
 * bar; a seasonal remap declared above the Header would repaint chrome that has
 * its own contract (§11.8).
 *
 * Why `usePathname` and not a prop: it resolves during SSR, so the class is
 * present in the first paint. No flash, no post-hydration reflow.
 *
 * Why the wrapper is not rendered at all off `/`: an always-present `<div>`
 * re-parents `<main>` on every route, which breaks sibling-combinator rules
 * that key off `main` (`main:has(#pledge) ~ .back-to-top`,
 * `main:has(.sbi) ~ .back-to-top`). Returning a fragment keeps every other
 * route's DOM exactly as shipped.
 *
 * On `/` the wrapper is layout-neutral — `.app` and `main` carry no
 * box-generating styles in this repo, so a plain block div renders identically.
 * If `.app` ever becomes a flex/grid container this wrapper must move to
 * `display: contents` and the grain layer must move onto `.home` (§11.6).
 */
export default function SeasonalScope({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const seasonal = SEASONAL_HOME && pathname === '/';

  if (!seasonal) {
    return <>{children}</>;
  }

  return <div className="seasonal-scope">{children}</div>;
}
