# NBCFC Website - Next.js + TypeScript Foundation

// Programmer by Thapza

## 🚀 **Updated Technology Stack**

### **Core Framework**
- ✅ **Next.js 15.5.6** - Server-side rendering & App Router
- ✅ **React 19.2.0** - Latest React with concurrent features
- ✅ **TypeScript 5.7.2** - Type-safe development
- ✅ **Tailwind CSS 4.1.14** - Utility-first styling
- ✅ **Framer Motion 12.23.24** - Smooth animations & gestures
- ✅ **Sass/SCSS 1.93.2** - Advanced CSS preprocessing

### **Key Features Added**
- 🔥 **Server-Side Rendering (SSR)** - Better SEO & performance
- 🔥 **TypeScript Integration** - Type safety & better DX
- 🔥 **App Router** - Modern Next.js routing
- 🔥 **Metadata API** - Built-in SEO optimization
- 🔥 **Advanced Animations** - Framer Motion integration
- 🔥 **Sass Styling** - Variables, mixins, and advanced CSS

## 📁 **Project Structure**

```
NBCFC_website/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── sermons/page.tsx   # Sermons page
│   └── ...                # Other pages
├── src/                   # Existing React components
│   ├── components/        # Reusable components
│   ├── pages/            # Page components
│   ├── types/            # TypeScript definitions
│   └── styles/           # Global styles
├── next.config.js        # Next.js configuration
├── tsconfig.json         # TypeScript configuration
└── tailwind.config.js    # Tailwind CSS configuration
```

## 🛠️ **Available Scripts**

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

## 🎨 **Brand Integration**

- **Primary Color**: `#458787` (NBCFC Blue-Green)
- **Secondary Color**: `#5d9c7e` (NBCFC Green)
- **Typography**: Montserrat (H1), Poppins (Body)
- **Theme**: Dark mode with professional styling
- **Animations**: Smooth Framer Motion transitions
- **Advanced Styling**: Sass variables and mixins

## 🔧 **TypeScript Types**

Comprehensive type definitions for:
- `Sermon` - Sermon data structure
- `Event` - Church events
- `Ministry` - Ministry information
- `Location` - Church locations
- `GivingOption` - Giving categories
- `NBCFCTheme` - Brand colors
- `ComponentProps` - Reusable component props

## 🚀 **Benefits of Migration**

### **Next.js Advantages**
- ⚡ **Faster Initial Load** - Server-side rendering
- 🔍 **Better SEO** - Built-in metadata & sitemap
- 📱 **Mobile Performance** - Optimized for mobile
- 🎯 **Image Optimization** - Automatic image optimization

### **TypeScript Advantages**
- 🛡️ **Type Safety** - Catch errors at compile time
- 🔧 **Better IDE Support** - Enhanced autocomplete
- 📚 **Self-Documenting** - Types serve as documentation
- 🚀 **Refactoring Safety** - Safer code changes

## 🌐 **Development Server**

The project now runs on Next.js development server:
- **URL**: `http://localhost:3000`
- **Hot Reload**: Automatic refresh on changes
- **TypeScript**: Real-time type checking
- **Tailwind**: Instant style updates

## 📱 **Mobile-First Design**

- Responsive breakpoints optimized for mobile
- Touch-friendly interface elements
- Fast loading on mobile networks
- Progressive Web App ready

## Christmas hero — seasonal surface

While the seasonal flag is on, the homepage hero ships the approved Christmas
artwork in place of the cinematic video. It is one surface: the homepage
`<Hero>`. No other route's output changes.

**Status: off.** `CHRISTMAS_HERO` and `SEASONAL_HOME` are `false`, so the video
hero is live and the artwork is retired, not deleted. Turn them on to restore the
2026 Christmas surface exactly.

### Reverting

`src/components/Hero/heroVariant.ts` holds the single switch:

- `CHRISTMAS_HERO = true` → the Christmas artwork.
- `CHRISTMAS_HERO = false` → the video hero, as it shipped before (current).
- `SEASONAL_HOME` is the second switch: it dresses the rest of `/` in the same
  palette. Leave it matched to `CHRISTMAS_HERO`; a cream bar over a dark video
  hero is two surfaces arguing.

The video branch in `Hero.jsx` was left intact rather than rewritten, so the flip
is a genuine one-line revert. `src/app/layout.tsx` imports the same flag, so the
document head cannot preload the retired video while the artwork is live.

### Where the artwork lives

`public/images/hero-christmas/` — 18 files: `desk-{860,1080,1620}` (4:5 crop,
`≥1024`) and `mob-{750,1080,1620}` (1080:1650), each as `.avif` (q50) /
`.webp` (q72) / `.jpg` (q80). The `<picture>` selects by breakpoint and then by
format in that order. The PSD is the design source outside this repo; it is not
a build input, and nothing regenerates these files.

`scripts/validate-assets.js` checks the AVIF signature (ISO-BMFF `ftyp` at bytes
4–7), so a corrupt AVIF blocks the build instead of passing as an unknown type.

### Rolling back

Set `CHRISTMAS_HERO = false` in `src/components/Hero/heroVariant.ts` and rebuild.
No database change, no migration, no deleted asset — the artwork can stay in
`public/` unused, or be removed once the flag is off.

### Verification

Measured on the production build in the built-in browser: Lighthouse
accessibility `100`, best-practices `100`, SEO `100`, zero failed audits
(lighthouse 13.4.1); CLS `0` on two separate loads; `0` console errors; keyboard
walkthrough reaches every control with a visible focus ring. Homepage first-load
JS `159 kB` against the `170 kB` ceiling. Captures:
`docs/verification/christmas-hero/hero-375.png` and `hero-1280.png`.

**Not verified, and not claimed:** Lighthouse performance (this harness exposes
no performance category), LCP under throttled 4G and INP (no measurement path —
this Chrome build does not deliver `largest-contentful-paint` entries to a
buffered observer at all), and screen-reader pairings (no screen reader is
available in this environment).

### Open items on this route, pre-existing

`web-seo` returned BLOCK on `/` for site-wide metadata debt that predates the
seasonal change: no `link rel="canonical"`, no Open Graph or Twitter card tags,
`lang="en"` rather than `en-ZA`, title 46 characters (target 50–60), and meta
description 203 characters (target 140–160). None were introduced here, and
Lighthouse SEO still scores `100` because its SEO category tests none of those
five. Fixing them rewrites the `<head>` of every route, so it belongs to its own
piece of work rather than to a hero swap.

## New Building Project — pledge campaign

**What it is.** A pledge form and a live **pledge console** on
`/new-building-project#pledge`. The console is one card carrying two measures on
a single shared `R0 → goal` scale — **Pledged** (sum of pledges, raised
automatically) and **Received** (deposits confirmed, updated by hand). `GET
/pledge` redirects to the section so the QR code can stay short. Pledges are
an *intention*, not a payment; the Giving page takes the money. An admin surface
lists, exports, edits and deletes pledges and lets the office update the
"received" figure.

**The pledge section is currently hidden — the page is not.** One switch,
`PLEDGE_SECTION_VISIBLE` in `src/lib/pledge/visibility.ts`, is set to `false`
while pledges are not being invited yet. It withdraws exactly one thing: the
`<PledgeSection />` rendered at the foot of `/new-building-project` — the
barometer console, the pledge heading and copy, and the pledge form.

Everything else stays public and unchanged: `/new-building-project` itself with
its Vision, Progress, Project Overview and "Partner With Us" sections, the
"New Building" entry in the header and search, the sitemap entry, and the
"Building Project" card on `/giving`. The `Give Now` button on the page goes to
`/giving`, so giving is unaffected.

`/pledge` — the short QR URL — redirects to the campaign page with a `307` while
the section is hidden, because the `#pledge` anchor it normally targets no longer
exists. It is a `307` and not a `301` so a cached redirect cannot outlive the
hidden state. Nothing was deleted, and `/admin/pledge` and `/admin/login` are
untouched. Set it to `true`, push, and the section returns exactly as it was. See
the admin guide §9.

**Stack.** Next.js 15.5.7 (App Router, with legacy `src/pages` still serving most
routes), Prisma 6.19.0 with Postgres on Neon, Resend for email. There is no
CAPTCHA on the public form. Money is stored in integer cents everywhere.

### Local run

```bash
npm install
npx prisma migrate deploy   # apply migrations to the database in DATABASE_URL
npm run dev                 # http://localhost:3000
```

Admin sign-in is email + password. There is no emailed link: set a password
with `node scripts/hash-admin-password.mjs`, then sign in at `/admin/login`.
Five failed attempts against one address locks it for 15 minutes.

To exercise a **production** build locally against a Neon branch, export the
branch credentials so they beat `.env.production.local`, which otherwise wins in
production mode:

```bash
npm run build
set -a && . ./.env.local && set +a
npx next start
```

### Environment variables

Names only — values are never committed. `.env*` is gitignored.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection (Neon) |
| `SESSION_SECRET` | Signs the admin session cookie |
| `ADMIN_PASSWORD_HASHES` | Admin credentials for email+password sign-in. **Its keys are the admin list.** |
| `OFFICE_EMAIL` | Recipient of new-pledge notifications |
| `NEXT_PUBLIC_SITE_URL` | Absolute origin for links in emails |
| `RESEND_API_KEY` | Resend sending key |
| `RESEND_FROM` | Verified sending address |

`ADMIN_EMAILS` is no longer read by anything. It was the magic-link allowlist;
`ADMIN_PASSWORD_HASHES` replaced it and carries both the admin list and the
credentials, so there is exactly one place an admin is defined.

There is no CAPTCHA on the pledge form. Do not add `RECAPTCHA_SECRET` — nothing
reads it any more.

`OFFICE_EMAIL` is `thapelo@nbcfc.org.za`, **not** `office@`. A live end-to-end
test on 2 November 2026 showed `office@nbcfc.org.za` bounces — the address is
not deliverable, while `admin@` and `thapelo@` on the same domain both deliver.
Notifications are routed to a mailbox that is proven to work. Change it once the
office has a real one, and re-test before believing it.

### Go-live requirement

**The migration is already applied and the endpoint is live.** On 2 November 2026
the DDL and its `_prisma_migrations` bookkeeping row were applied to the
production branch by hand, and the resulting schema was diffed against the
development branch: tables, columns, indexes and the migration row all match. Do
**not** run `prisma migrate deploy` — it would find the migration already
recorded and skip it, which is harmless but unnecessary.

All required environment variables are set in Vercel for Production. There is
nothing else to configure before the form accepts a pledge. `vercel.json`'s build
command is `prisma generate && next build`; it does not run migrations, so schema
changes are always a deliberate act.

### Where content lives

- Campaign goal, received figure, heading, body and hero image: the
  `CampaignSettings` singleton row (`id = 'default'`), edited at `/admin/pledge`.
  The goal is never hard-coded; `DEFAULT_GOAL_CENTS` in `src/lib/pledge/format.ts`
  is only the pre-fetch fallback and must stay equal to the schema default.
- Pledges: the `Pledge` table. Deletes are soft (`deletedAt`), so the row
  survives and the totals recompute.
- Default public copy: `src/components/Pledge/PledgeSection.tsx`.

### Rolling back

The migration is additive — it only creates the `pledges` and
`campaign_settings` tables — so reverting the deploy leaves existing data intact.
To clear test pledges before launch, sign in and use the Wipe action, which
requires typing `WIPE`; it is refused otherwise.

### Verification

`node scripts/contrast-audit.mjs` re-checks every authored colour pair (84
measurements). Captures at 375 and 1280 live in `docs/verification/`.

Measured on the production build in the built-in browser: CLS `0` (zero layout
shifts), LCP `140 ms` on the hero render, TTFB `13 ms`, and `0` console errors
(16 pre-existing repo-wide warnings, none pledge-related). Those timing figures
are localhost with a warm cache, so they are not field numbers.

**Not verified, and not claimed:** Lighthouse performance, LCP under throttled
4G, and INP. The built-in browser exposes no network throttling and its
Lighthouse is pinned to accessibility / SEO / best-practices, so the mobile
performance rows of the verification gate remain open. A click-to-next-paint of
`33 ms` was observed on the pledge CTA, but that is a synthetic-click proxy for
INP, not INP, and should not be read as passing that row. The bundle budget was
measured at build time instead: `152 kB` first load, against a `170 kB` ceiling.

### Security pass — findings outstanding (G4)

Run 2 November 2026 against the pledge submission path and the admin surface.
**This pass was not closed by its owner** (`web-security`); the verdicts below
are the principal's observations, not an independent sign-off.

Cleared:

- Admin session cookie is `HttpOnly`, `Secure` in production, `SameSite=Strict`,
  `Path=/`, with a `Max-Age`.
- Every mutating `/api/admin/*` route resolves auth through `requireAdmin()` in
  `src/app/api/admin/_guard.ts`. The three `/api/admin/auth/*` routes are the
  auth flow itself and correctly have no guard.
- No mass assignment: `PATCH /api/admin/pledge/[id]` and the campaign route each
  build an explicit field allowlist rather than spreading the request body.
- No injection surface: no `$queryRawUnsafe`, `executeRawUnsafe`,
  `dangerouslySetInnerHTML`, `eval` or `new Function` in the pledge or admin
  code.
- No secret reachable from the client: 2.33 MB of `.next/static` scanned for
  known key prefixes and for three live env values (`DATABASE_URL`,
  `RESEND_API_KEY`, `SESSION_SECRET`) — zero hits.
- `.env.local`, `.env`, `.env.production.local` and `.env.preview.local` are all
  gitignored; only `.env.example` is tracked.
- The custom `cloudinary-loader.js` only rewrites `res.cloudinary.com` URLs and
  passes anything else through verbatim, so it never fetches the
  admin-editable `pledgeHeroImageUrl` server-side — no SSRF path.
- A cross-origin `POST /api/pledge` is rejected `403` on the `Origin` header. A
  request with no `Origin` at all is allowed, deliberately, so the check can
  never reject a real pledge.
- Duplicate submissions are bounded: an identical pledge from the same address
  inside two minutes is stored once. (The `submissionId` field that was accepted
  and never read has been deleted, so nothing on this endpoint reads as a
  control it is not.)

### Admin sign-in

Email + password. The magic-link flow was removed on 3 November 2026 because it
failed in production for reasons that cannot be patched:

- the emailed URL is a **single-use token**, and mail scanners at Google and
  Microsoft fetch links in mail. The scanner redeems it, and the human who
  clicks a moment later is told the link has already been used;
- the session cookie is `SameSite=Strict`, and a link click is a cross-site
  navigation followed by an apex→www hop, so the cookie can be set on a host
  that is not the host being browsed. The user lands on `/admin/pledge` with no
  session and is bounced back to the login page;
- the single-use cache was process-local, so reuse protection silently failed
  open across serverless instances.

A form POST has none of those properties. What the new flow does:

- **Hashing** — Node's built-in `scrypt`, N=16384, r=8, p=1, 64-byte output,
  with a 16-byte random salt per credential. No dependency was added.
- **Storage** — one env var, `ADMIN_PASSWORD_HASHES`. Its keys are the admin
  list, so there is exactly one source of truth. `ADMIN_EMAILS` is no longer
  read.
- **Lockout** — 5 failures against one address locks it for 15 minutes, counted
  per address rather than per IP, so rotating IPs buys nothing. A locked
  address is refused even when the password is correct, and no cookie is
  issued.
- **Enumeration** — an unknown address still pays a full scrypt computation
  against a dummy salt, and every failure returns the same string. Measured
  response time is identical: 0.03 s for both.
- **Session** — unchanged: the same signed, `HttpOnly`, `Secure`,
  `SameSite=Strict` cookie every `/api/admin/*` route already verifies.
- **Origin** — a cross-origin POST is refused `403`, and a request with no
  `Origin` is allowed, so a real sign-in is never blocked by the check.

Passwords are set with `node scripts/hash-admin-password.mjs`, which reads the
password from a TTY with echo off, writes the hash to `.env.local`, and prints
the command to push it to Vercel. The password is never printed, never written
to disk, and never passed as an argument, so it cannot land in shell history.

Outstanding:

| Severity | Finding | Note |
|---|---|---|
| Medium | `script-src` still carries `'unsafe-inline'` on the 42 statically prerendered routes. | See "Content-Security-Policy" below. On the strict routes it is gone. This is a limitation of prerendering, not a preference, and it is the one part of the original High finding that is not closed. |
| Medium | Rate limiting in `src/lib/pledge/rateLimit.ts` is an in-process `Map`. | Per-instance on Vercel serverless, so it does not bound abuse across instances. Needs Redis/Postgres to be real. `429` responses also omit `Retry-After`. |
| Medium | `POST /api/pledge` has no CAPTCHA. | Intentional: reCAPTCHA was removed at the client's request and no longer appears anywhere in the codebase. What replaces it is a honeypot field, a same-origin check, per-IP (10 per 15 min) and per-email (20 per hour) rate limits, strict validation, and a two-minute duplicate window. That is a **weaker bar than a CAPTCHA**, and it is stated as such rather than presented as equivalent. A determined attacker can add junk rows; the office deletes them in the ledger, and `Wipe` clears everything before launch. Accepted residual risk. |
| Low | Admin lockout and the login rate limiter are in-process `Map`s. | Same caveat as the pledge limiter: on serverless the failure count is per instance, so an attacker spread across instances sees a looser bound than 5 attempts. |
| Low | Admin credentials live in one environment variable. | `ADMIN_PASSWORD_HASHES` replaces `ADMIN_EMAILS` and carries both the admin list and the hashes, so there is one place an admin is defined. Removing one means editing it and redeploying. Deliberate at two admins: no user table, no migration, no PII in the database. |
| Low | A leaked `ADMIN_PASSWORD_HASHES` is offline-crackable. | scrypt at N=16384, r=8, p=1 and a 16-byte per-credential salt makes that expensive, but it is not a guarantee against a weak password. Set a long one. |
| Low | HSTS is `max-age=63072000` without `includeSubDomains` or `preload`. | Deliberate. That pair would force HTTPS across every subdomain of `nbcfc.co.za` and submit the domain to the browser preload list, which is effectively one-way. Escalate once the subdomain inventory is confirmed. |

### Content-Security-Policy

The policy is generated per request in `src/middleware.ts` and is the single
source of truth — it was removed from `vercel.json`, because two CSP headers are
enforced as an intersection and would be near-impossible to debug. `'unsafe-eval'`
is gone site-wide.

The policy is **graded**, and the reason is structural. A nonce only reaches a
page that is dynamically rendered; Next.js generates static pages at build time
when no request exists, so no nonce can be injected. Those build-time inline RSC
payload scripts (`self.__next_f.push(...)`) would carry no nonce, and browsers
ignore `'unsafe-inline'` the moment a nonce or hash is present in `script-src`.
Sending one nonce policy to every route would therefore deliver 42 dead pages.

- **Strict** — `/admin*` and `/new-building-project`: `'nonce-…'`,
  `'strict-dynamic'`, no `'unsafe-inline'`. These are the routes that carry
  auth, session and personal information. `/new-building-project` was moved to
  `force-dynamic` for this; the static route count went from 43 to 42, which is
  the entire performance cost of the change.
- **Everything else** — `'self' 'unsafe-inline'` plus the hosts the app really
  loads, retained because those pages cannot carry a nonce while they stay
  prerendered and CDN-cached.

Two traps that cost real debugging time and are worth keeping written down:

1. **`src/middleware.ts`, not `middleware.ts`.** Because this project has a
   `src/` directory, a root-level `middleware.ts` is ignored **silently** — no
   build warning, and the headers simply never appear. It must live in `src/`.
2. **A hash disables `'unsafe-inline'`.** Adding the theme-script hash to the
   non-strict policy turned `'unsafe-inline'` off on all 42 static routes and
   killed every inline script on them. The hash is emitted only where there is
   no `'unsafe-inline'` to lose.

`style-src` keeps `'unsafe-inline'` on purpose: React renders inline style
attributes, and the pledge barometer fills set their width that way. Removing it
would zero the progress bars.

`form-action` allows `https://payment.payfast.io` explicitly. Without that entry
the `/giving` form stops reaching PayFast — a silent payments outage, which is
why it is called out in the middleware source.

The theme bootstrap lives in `src/lib/theme-init.ts` rather than inline in the
layout, so middleware can hash the exact same string at runtime and the policy
can never drift out of sync with the script it authorises.

Verify with: `curl -sI localhost:3000/new-building-project | grep -i csp` for the
strict policy, and a browser console on `/`, `/sermons` and `/admin/login` for
zero CSP violations. Note that `public/sw.js` caches responses *including their
headers*, so a stale policy string in the console can survive a deploy until the
service worker is unregistered — clear it before believing a violation.

---

**Status**: ✅ **Migration Complete** - Ready for development!
**Next Steps**: Continue building components with TypeScript & Next.js App Router
