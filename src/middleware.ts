// Content-Security-Policy, generated per request.
//
// Why the policy is graded rather than uniform
// --------------------------------------------
// A nonce is only applied to a page that is dynamically rendered. Next.js says
// so plainly: static pages are generated at build time, when no request or
// response headers exist, so no nonce can be injected. This app prerenders 43
// routes. If a nonce-bearing policy were sent to those routes, their build-time
// inline RSC payload scripts (`self.__next_f.push(...)`) would carry no nonce,
// `'unsafe-inline'` is ignored by CSP3 browsers the moment a nonce is present,
// and every one of those pages would arrive dead — no hydration, no interactivity.
//
// So the policy is split:
//
//   • STRICT routes — the ones that carry auth, session and PII — get a genuine
//     nonce policy with `'strict-dynamic'` and no `'unsafe-inline'`.
//   • Every other route keeps `'unsafe-inline'` in `script-src` because it
//     cannot carry a nonce while it remains statically prerendered and CDN-cached.
//     That is a real limitation, not a choice, and it is written down in the
//     README rather than implied away.
//
// `'unsafe-eval'` is gone everywhere. Nothing in the production build needs it.
//
// One trap worth naming, because it is silent: a hash-source or nonce-source in
// `script-src` causes browsers to IGNORE `'unsafe-inline'` in the same
// directive. Adding the theme hash to the non-strict policy therefore switched
// `'unsafe-inline'` off on all 42 statically rendered routes and killed every
// inline script on them — no hydration, blank titles. The hash is consequently
// emitted ONLY on strict routes, where there is no `'unsafe-inline'` to lose.
//
// `style-src` keeps `'unsafe-inline'` deliberately: React renders inline style
// attributes (the pledge barometer fills set their width that way, across 29
// files), and inline style attributes are governed by `style-src`. Removing it
// would zero the progress bars.

import { NextRequest, NextResponse } from 'next/server';
import { themeInitScript } from './lib/theme-init';

// Routes that carry authentication, session state or personal information.
// These are dynamically rendered, so a nonce actually reaches the HTML.
const STRICT_ROUTES: RegExp[] = [/^\/admin(?:\/|$)/, /^\/new-building-project(?:\/|$)/];

// Hosts the app really loads. Verified against the root layout; the previous
// policy also allowed googletagmanager, google-analytics, connect.facebook.net
// and www.google.com / www.gstatic.com (the latter two only for reCAPTCHA,
// which this project no longer uses). Nothing in this app requests any of them
// from script-src. www.google.com remains in frame-src for the Google Maps
// embeds on /contact and /visit.
const SCRIPT_HOSTS = [
  'https://t.mcp-analytics.com',
].join(' ');

// PayFast receives the /giving form by POST. Omitting this would break giving
// the moment `form-action` is enforced — money, silently.
const FORM_ACTION = "'self' https://payment.payfast.io";

// `next dev` compiles modules with eval-based source maps, so its client runtime
// needs `'unsafe-eval'`. The production build needs nothing of the kind — that
// claim in the header comment above was true of production and silently false of
// development, which made every `next dev` session fail to hydrate: no Lenis, no
// scroll reveals, no nav handlers, and a console that looked like a code bug
// rather than a policy one.
//
// Scoped to development deliberately. In production DEV_EVAL is the empty string,
// so the served policy is byte-identical to the one that was verified.
const DEV_EVAL = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '';

function makeNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/=+$/, '');
}

// Computed from the shared constant, so the hash can never drift away from the
// script it authorises.
let themeHashPromise: Promise<string> | null = null;
function themeScriptHash(): Promise<string> {
  if (!themeHashPromise) {
    themeHashPromise = crypto.subtle
      .digest('SHA-256', new TextEncoder().encode(themeInitScript))
      .then((digest) => btoa(String.fromCharCode(...new Uint8Array(digest))));
  }
  return themeHashPromise;
}

function buildPolicy(scriptSrc: string): string {
  return [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
    `img-src 'self' data: blob: https:`,
    `font-src 'self' data: https://fonts.gstatic.com`,
    `connect-src 'self' https: https://t.mcp-analytics.com`,
    `media-src 'self' https://audio-ssl.itunes.apple.com https://*.itunes.apple.com`,
    `frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://assetcdn.streamworks.co.za`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `frame-ancestors 'self'`,
    `form-action ${FORM_ACTION}`,
    `upgrade-insecure-requests`,
  ].join('; ');
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const strict = STRICT_ROUTES.some((re) => re.test(pathname));
  const nonce = strict ? makeNonce() : null;

  // The theme bootstrap is a plain inline <script> we author ourselves, so
  // Next.js does not attach a nonce to it. A hash authorises it on strict
  // routes, and hashes stay valid under 'strict-dynamic'.
  const themeHash = await themeScriptHash();

  // DEV_EVAL carries its own leading space when set, so production (empty) yields
  // exactly the original single-spaced policy — byte-identical, not near-identical.
  const scriptSrc = nonce
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' 'sha256-${themeHash}'${DEV_EVAL} ${SCRIPT_HOSTS}`
    : `'self' 'unsafe-inline'${DEV_EVAL} ${SCRIPT_HOSTS}`;

  const csp = buildPolicy(scriptSrc);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('Content-Security-Policy', csp);
  if (nonce) requestHeaders.set('x-nonce', nonce);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);

  // No `includeSubDomains` and no `preload`: that pair would force HTTPS across
  // every subdomain of nbcfc.co.za and submit the domain to the browser preload
  // list, which is effectively one-way. Escalate once the subdomain inventory
  // is confirmed.
  response.headers.set('Strict-Transport-Security', 'max-age=63072000');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()',
  );

  // COOP, and deliberately NOT COEP.
  //
  // COOP severs the `window.opener` reference a cross-origin page would
  // otherwise hold on us, which is the primitive behind reverse tabnabbing and
  // a class of cross-site leak. Decision checked against the app rather than
  // assumed: nothing here opens a cross-origin popup (`window.open` appears
  // nowhere in `src/`), and giving is a same-tab form POST to
  // payment.payfast.io, which a top-level navigation is unaffected by. So
  // `same-origin` costs the site nothing.
  //
  // COEP is the other half of cross-origin isolation and is NOT set, on
  // purpose. `require-corp` would block every subresource that does not send
  // `Cross-Origin-Resource-Policy`, which is most of what this site renders —
  // Cloudinary images through the custom loader, YouTube thumbnails and embeds,
  // iTunes preview audio, the Streamworks iframe — and none of those origins can
  // be made to opt in. Isolation is not worth a broken page.
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');

  return response;
}

export const config = {
  matcher: [
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
