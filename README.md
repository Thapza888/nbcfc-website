# NBCFC Website

Public website for New Beginnings Christian Family Church (NBCFC), built with Next.js. This repository contains App Router routes and legacy page/component routes under `src/`.

## Stack

Versions verified from the current lockfile/build on 16 Nov 2026:

- Next.js 15.5.7 (lockfile range `^15.5.6`)
- React / React DOM 18.3.1
- TypeScript 5.7.2
- Prisma / Prisma Client 6.19.0 (lockfile range `^6.17.1`)
- Sass 1.93.2
- Tailwind CSS 4.1.14

The repository also uses JavaScript/JSX, CSS/SCSS, and a Prisma-backed database. The Growth Track hero and global header components are in `src/`.

## Local development

Install dependencies with `npm ci`. Build-time Prisma generation and asset validation run through the package scripts.

Port 3000 is reserved for another local service. Run this website on port 3100:

```bash
npx next dev -p 3100
```

Open `http://localhost:3100`. Do not terminate or replace the service on port 3000.

Useful checks:

```bash
npm run type-check
npx eslint src/pages/NextSteps/NextSteps.jsx
npm run build
npx next start -p 3100
```

`npm run build` runs Prisma generation, asset validation and the production build. Stop the local server on port 3100 before building, then start the production build with `npx next start -p 3100` for local verification. Never use a production deploy flag as part of local verification.

## Environment variables

Use `.env.local` for local secrets. It is gitignored; do not commit secrets or expose values in browser code. The repository's example environment files list these variable names:

`DATABASE_URL`, `RESEND_API_KEY`, `RESEND_FROM`, `EMAIL_RECIPIENT`, `WEBSITE_FEEDBACK_RECIPIENT`, `CONTACT_EMAIL_RECIPIENT`, `SERIES_SURVEY_RECIPIENT`, `SBI_INTEREST_RECIPIENT`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`, `FROM_EMAIL`, `CRON_SECRET`, `SBI_REMINDER_SECRET`, `SBI_APPLICATION_OPEN_DATE`, `SBI_APPLICATION_URL`, `SBI_REMINDER_BATCH_SIZE`, `YOUTUBE_CHANNEL_ID`.

## Content and assets

- App Router routes: `src/app/`
- Shared UI: `src/components/`
- Route/page components and their styles: `src/pages/`
- Data and content modules: `src/data/`
- Static files: `public/`
- Prisma schema: `prisma/schema.prisma`

The Growth Track page component is `src/pages/NextSteps/NextSteps.jsx`; its styles are in `src/pages/NextSteps/NextSteps.css`. The locally optimized video and poster are in `public/videos/` and `public/images/`.

## Deployment

Deployment is configured for Vercel (`vercel.json`). A repository maintainer deploys through the approved Vercel project/workflow after local verification and explicit release authorization. Do not deploy or push a deploy-triggering change without that authorization.

## Rollback

For a Vercel release, use the Vercel dashboard to promote the last known-good deployment or revert the release through the approved project workflow. For local work, return to the previous conventional commit on its work branch. Preserve production data; application rollback is not a database rollback.
