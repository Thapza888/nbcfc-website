/**
 * Globals published by `public/assets/js/worship-engine.js`.
 *
 * The engine is a plain script that is appended after hydration, so it can only
 * reach the React tree through `window`. These declarations exist so that
 * `WorshipEngineLoader.tsx` can read and clear those slots under `strict`.
 */

type WorshipCatalogEntry = Record<string, unknown>;

interface WorshipEngineApi {
  setCatalog?: (catalog: WorshipCatalogEntry[]) => void;
  [key: string]: unknown;
}

declare global {
  interface Window {
    __WORSHIP_CATALOG__?: WorshipCatalogEntry[];
    WorshipEngine?: WorshipEngineApi;
  }
}

export {};
