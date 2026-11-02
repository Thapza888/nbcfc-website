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

## New Building Project — pledge campaign

**What it is.** A pledge form and a live **pledge console** on
`/new-building-project#pledge`. The console is one card carrying two measures on
a single shared `R0 → goal` scale — **Pledged** (sum of pledges, raised
automatically) and **Received** (deposits confirmed, updated by hand). `GET
/pledge` 301-redirects to the section so the QR code can stay short. Pledges are
an *intention*, not a payment; the Giving page takes the money. An admin surface
lists, exports, edits and deletes pledges and lets the office update the
"received" figure.

**Stack.** Next.js 15.5.7 (App Router, with legacy `src/pages` still serving most
routes), Prisma 6.19.0 with Postgres on Neon, Resend for email, reCAPTCHA v3 on
the public form. Money is stored in integer cents everywhere.

### Local run

```bash
npm install
npx prisma migrate deploy   # apply migrations to the database in DATABASE_URL
npm run dev                 # http://localhost:3000
```

Admin sign-in is a magic link sent by Resend; the token is single-use and expires
after 15 minutes. Sign in at `/admin/login`.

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
| `ADMIN_EMAILS` | Comma-separated allowlist for magic-link sign-in |
| `OFFICE_EMAIL` | Recipient of new-pledge notifications |
| `NEXT_PUBLIC_SITE_URL` | Absolute origin for links in emails |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA v3 site key (public) |
| `RECAPTCHA_SECRET` | reCAPTCHA v3 verification secret |
| `RESEND_API_KEY` | Resend sending key |
| `RESEND_FROM` | Verified sending address |

Without the two reCAPTCHA variables the public endpoint answers `503` and the
form shows its test-mode notice, by design.

### Go-live requirement

**The migration is already applied to production.** On 2 November 2026 the
DDL and its `_prisma_migrations` bookkeeping row were applied to the production
branch by hand, and the resulting schema was diffed against the development
branch: tables, columns, indexes and the migration row all match. Do **not**
run `prisma migrate deploy` — it would find the migration already recorded and
skip it, which is harmless but unnecessary.

What is still outstanding before the form can accept a pledge in production is
the **reCAPTCHA v3 key pair**. `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` and
`RECAPTCHA_SECRET` are not set, so `isRecaptchaConfigured()` is false and
`POST /api/pledge` answers `503`. Create a v3 key at
https://www.google.com/recaptcha/admin/create, add the `www.nbcfc.co.za`
domain, and set both variables in Vercel for Production. `vercel.json`'s build
command is `prisma generate && next build`; it does not run migrations, so
schema changes are always a deliberate act.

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

---

**Status**: ✅ **Migration Complete** - Ready for development!
**Next Steps**: Continue building components with TypeScript & Next.js App Router
