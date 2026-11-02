// The pre-hydration theme bootstrap.
//
// This lives here rather than inline in the root layout for one reason: the
// Content-Security-Policy in `middleware.ts` authorises this exact script by
// SHA-256 hash, and the hash is computed from this string at runtime. If the
// script is edited anywhere, the hash follows automatically, so the policy can
// never drift out of sync with the script and silently block the theme.
//
// Keep this a plain module with no imports: `middleware.ts` runs on the edge
// runtime and imports it.

export const themeInitScript = `(function(){try{var k='nbcfc-theme';var t=localStorage.getItem(k);var el=document.documentElement;el.classList.remove('light','dark');if(t==='light'){el.classList.add('light');}else{el.classList.add('dark');}}catch(_){try{document.documentElement.classList.add('dark');}catch(__){}}})();`;
