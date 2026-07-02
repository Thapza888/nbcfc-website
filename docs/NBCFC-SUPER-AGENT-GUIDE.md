# NBCFC Super Agent Guide

**Purpose:** This document tells staff — and any AI agent working on the NBCFC website — exactly what is needed to operate at a **super high** level: fast, accurate, on-brand, and production-safe.

**Audience:** NBCFC comms/design staff, developers, and Cursor AI agents.

**Live site:** https://www.nbcfc.co.za  
**Vercel project:** `nbcfc-website`

---

## 1. What “Super High Agent” Means for NBCFC

A super high NBCFC agent can:

| Can do reliably | Cannot guess — needs you |
|-----------------|--------------------------|
| Update copy, images, links, events | Correct dates, prices, doctrine |
| Match NBCFC brand and grammar | Final approval on sensitive messaging |
| Find the right file and edit it | Ticket URLs before they exist |
| Run dev server, build, deploy | Business decisions without confirmation |
| Add events to Upcoming + Key Dates | Whether an event is public yet |
| Fix layout, mobile, accessibility basics | Official photography/assets not supplied |

**Rule of thumb:** The agent is excellent at **implementation**. NBCFC staff remain the **source of truth** for church facts.

---

## 2. What NBCFC Must Provide (Human Inputs)

Give these upfront for best results. Incomplete info = slower work or wrong assumptions.

### A. Event updates (most common task)

For every event, provide:

| Field | Example |
|-------|---------|
| **Event name** | Beyond Youth Conference |
| **Date(s)** | Fri 3 Jul 2026 |
| **Time(s)** | 2:00 PM – 7:00 PM |
| **Location** | 5 Huckleberry Rd, Freeway Park, Boksburg |
| **Category** | 418 Youth / NBCFC Kids / Growth Track / Services |
| **Flyer image URL** | Cloudinary link (preferred) |
| **Registration URL** | Quicket, Church Center, or “none yet” |
| **Publish now?** | Yes / hide until date X |
| **Key Dates?** | Add to calendar strip (month + day entries) |

**Example prompt (copy/paste):**

```text
Add event to /events and Key Dates:
- Name: Heartbeat Women's Conference
- Dates: Fri 28 Aug (7 PM) + Sat 29 Aug (9 AM) 2026
- Image: https://res.cloudinary.com/.../HB_26_fb.jpg
- Category: Services
- Register: [URL or "Learn more only"]
- Publish: yes
```

### B. Homepage promo card

| Field | Where it lives |
|-------|----------------|
| Flyer image URL | `src/components/Connect/Connect.jsx` |
| Ticket/external link | Same file |
| Kicker text above card | `src/pages/Home/Home.jsx` (`home-series-row__kicker--sunday`) |

### C. Copy changes

- Paste **exact wording** you want, or say “fix grammar only”
- Flag if wording is **doctrinal** or **date-sensitive** (agent will ask before changing meaning)

### D. Assets

- **Preferred:** Cloudinary URLs (already used across the site)
- **Alternative:** File in `public/` with clear filename
- Always include **alt text context** (event name, date, audience)

### E. Links & integrations

| Service | Used for |
|---------|----------|
| [Quicket](https://www.quicket.co.za) | Paid events (Youth, Kids, conferences) |
| [Church Center](https://nbcfc.churchcenter.com) | Registrations (baptism, child dedication) |
| Cloudinary | Flyers, hero images, pastor photos |
| YouTube | Sermons, live streams |
| Resend / Mailgun | Contact, survey, SBI emails |
| PayFast / Yoco | Giving (see `docs/yoco-giving-integration.md`) |

---

## 3. Access the Agent Needs

### Required (for full capability)

| Access | Why |
|--------|-----|
| **Cursor** with this repo open | Edit code, run terminal, deploy |
| **Vercel** — project `nbcfc-website` | Production deploy (`vercel deploy --prod`) |
| **Git** repo read/write | Commits & PRs (only when staff request) |

### Optional but high-value

| Access | Why |
|--------|-----|
| **Cloudinary** | Upload flyers; return URL for events/home |
| **Quicket / Church Center** | Confirm ticket links, times, pricing |
| **Vercel env vars** | Email, DB, YouTube, cron secrets |
| **Google Cloud (YouTube API)** | Sermon search, durations, view counts |

### Environment variables

See `.env.example` for the full list. Critical groups:

- **Email:** `RESEND_API_KEY`, `*_RECIPIENT` addresses
- **YouTube:** `YOUTUBE_CHANNEL_ID` (required); `YOUTUBE_API_KEY` (optional, richer features)
- **Database:** `DATABASE_URL` (Prisma — forms, SBI interest)
- **Cron:** `CRON_SECRET`, SBI reminder vars

Never commit `.env` or `.env.local`. Set secrets in **Vercel Dashboard → Settings → Environment Variables**.

---

## 4. Knowledge Base — Read These First

The agent should treat these as authoritative:

| Document | Use when |
|----------|----------|
| `BRAND_GUIDELINES.md` | Colors, fonts, NBCFC language |
| `DEPLOYMENT_GUIDE.md` | Vercel deploy steps |
| `FEATURES_GUIDE.md` | Plain-language site features for staff |
| `EMAIL_FORMS.md` | Contact, survey, feedback flows |
| `docs/yoco-giving-integration.md` | Giving/payments |
| `NBCFC_YOUTUBE_SETUP.md` / `YOUTUBE_API_SETUP.md` | Sermons & video |
| `.cursor/rules/*.mdc` | AI behavior: grammar, design bar, 10-gate audit |

### NBCFC language (always use)

- **Growth Track** — not “Next Steps” (unless referring to the `/next-steps` page name)
- **Dream Team** — not “volunteers”
- **NBCFC family** — not “church family”
- **Small Groups** — community/discipleship in groups
- **418 Youth** / **418 YTH** — youth ministry branding
- Vision pillars: **Encounter God · Live in Freedom · Discover Purpose · Make a Difference**

### Grammar rule

Fix poor grammar in **published** copy silently, then briefly tell staff what changed. Do not alter doctrine, dates, or facts without confirmation.

---

## 5. Codebase Map — Where Things Live

```
NBCFC_website/
├── src/app/              # Next.js App Router (routes, API, metadata)
├── src/pages/            # Page UI (Home, Events, Sermons, etc.)
├── src/components/       # Reusable UI (Header, Hero, Connect, …)
├── src/data/events.js    # ⭐ Events list + Key Dates calendars
├── src/styles/           # global.css, nbcfc.scss
├── public/               # Static assets (PDFs, icons, sw.js)
├── prisma/               # Database schema
├── docs/                 # Project documentation (this file)
└── .cursor/rules/        # AI agent rules
```

### High-traffic edit locations

| Task | Primary file(s) |
|------|-----------------|
| **Upcoming Events cards** | `src/data/events.js` |
| **Key Dates calendar** | `src/data/events.js` → `*2026Calendar` arrays + `src/pages/Events/Events.jsx` |
| **Home promo flyer card** | `src/components/Connect/Connect.jsx` + `src/pages/Home/Home.jsx` |
| **Home vision pillars** | `src/pages/Home/Home.jsx` → `HOME_VISION_PILLARS` |
| **Holy Communion section** | `src/pages/Events/Events.jsx` |
| **Header / nav** | `src/components/Common/Header/Header.jsx` |
| **Footer** | `src/components/Common/Footer/Footer.jsx` |
| **Giving** | `src/pages/Giving/Giving.jsx` |
| **Youth** | `src/pages/Youth/`, `src/app/youth/` |
| **Sermons** | `src/pages/Sermons/`, `src/app/api/youtube/` |

### Event object shape (`src/data/events.js`)

```js
{
  id: 'unique-slug-2026-08-28',
  name: "Heartbeat Women's Conference",
  slug: 'heartbeat-womens-conference-2026-08-28',
  date: '2026-08-28',           // ISO date
  endDate: '2026-08-29',        // optional, multi-day
  time: 'Fri 7:00 PM · Sat 9:00 AM',
  location: '5 Huckleberry Road, Freeway Park, Boksburg',
  category: 'services',       // 418-youth | nbcfc-kids | growth-track | services
  badge: 'in-person',
  ctaText: 'Register',          // or 'Learn more'
  registerUrl: 'https://...',   // external ticket link
  linkHref: '/visit',           // internal fallback
  description: '...',
  image: 'https://res.cloudinary.com/...',
  hidden: true,                 // optional — remove or set false to publish
}
```

### Key Dates calendar entry shape

```js
{ date: '2026-08-28', title: "Heartbeat Women's Conference", subtitle: 'Night 1', times: ['7:00 PM'] }
```

When adding a **new month**, also wire it in `Events.jsx` (import + `months` array).

---

## 6. Standard Workflows

### Workflow A — New event (full)

1. Add object to `events` array in `src/data/events.js`
2. Add matching entries to the correct `*2026Calendar` array
3. If new month → import calendar + add tab in `Events.jsx`
4. Set `hidden: false` only when approved to publish
5. Run `npm run dev` → check `/events`
6. Deploy: `vercel deploy --prod` (when staff asks)

### Workflow B — Homepage promo swap

1. Update image URL + link in `Connect.jsx`
2. Update kicker in `Home.jsx`
3. Verify mobile crop and alt text
4. Deploy when approved

### Workflow C — Copy-only fix

1. Grep for existing text
2. Edit in place; preserve component styling
3. Note grammar fixes to staff
4. Deploy if production-ready

### Workflow D — UI / new section

1. Read `BRAND_GUIDELINES.md` + `.cursor/rules/nbcfc-premium-ui-direction.mdc`
2. Match existing spacing, tokens (`--nbcfc-primary`, Montserrat/Poppins)
3. Mobile-first; check `prefers-reduced-motion`
4. Optional: run **10 GATE WEBSITE RULE PROMPT** audit before ship

---

## 7. Design & Quality Bar

Reference quality: [Church of the Highlands](https://churchofthehighlands.com/) for **polish and clarity** — never copy their colors, logo, or fonts.

**NBCFC must keep:**

- Primary `#458787`, secondary `#5d9c7e`
- Montserrat (headings), Poppins (body)
- Premium, human-crafted UI — no gimmicky or “AI-looking” layouts
- Lego theme on Kids pages only (`--lego-*` tokens)

**Before shipping UI:**

1. Clear hierarchy on mobile first?
2. Tap targets and spacing OK?
3. Focus states for keyboard users?
4. Correct NBCFC terminology?
5. No placeholder or broken images?

---

## 8. Deploy & Production

```bash
# Local dev
npm run dev          # http://localhost:3000

# Production deploy (Vercel)
vercel deploy --prod
```

- **Production URL:** https://www.nbcfc.co.za
- **Inspect deployments:** Vercel dashboard → `nbcfc-website`
- Agent should **not** commit or push unless staff explicitly asks
- After deploy: hard-refresh or wait ~1 min for CDN

### Pre-deploy checklist

- [ ] Copy dates and times verified by staff
- [ ] Ticket links open correctly
- [ ] Images load (Cloudinary URLs valid)
- [ ] Mobile layout checked on `/events` and `/`
- [ ] No secrets in committed files

---

## 9. Decision Authority

| Agent can do without asking | Agent must ask first |
|-----------------------------|----------------------|
| Fix spelling/grammar in supplied copy | Change service times permanently |
| Wire supplied URL to supplied image | Publish hidden/draft events |
| Match existing design patterns | Doctrine/theology wording |
| Run dev server and preview | Git commit, push, force deploy |
| Deploy when staff says “vercel prod” | Delete events or pages |
| Add Key Dates when staff says to | Rename ministries or leadership titles |

---

## 10. Prompt Templates for Staff

### Quick copy change
```text
On /events, Holy Communion section: change "every Sunday" to "the first Sunday of every month".
```

### Event + Key Dates
```text
Add Beyond Youth Conference to Upcoming Events and July Key Dates.
Image: [URL]
Tickets: [Quicket URL]
Date: 3 Jul 2026, 2 PM
Category: 418 Youth
```

### Homepage promo
```text
Replace home promo card with [image URL], link to [ticket URL].
Update kicker to "Friday 3 July at NBCFC".
```

### Deploy
```text
vercel prod — nbcfc-website
```

### Full page audit
```text
10 GATE WEBSITE RULE PROMPT — audit /events
```

---

## 11. Known Gotchas

| Issue | Notes |
|-------|-------|
| `hidden: true` on events | Event exists in data but won’t show until published |
| Two routing layers | `src/app/` routes wrap `src/pages/` components — check both |
| `fadeUp` import warnings | Known build warnings in NewBuilding/Pastors — non-blocking |
| Flyer vs Quicket times | Prefer staff-confirmed time; flyer and Quicket may differ |
| Communion schedule | First Sunday of the month (not every Sunday) |
| Growth Track vs Next Steps | Pillar subtitle = Growth Track; `/next-steps` route may still exist |
| Past calendar months | Key Dates tabs auto-hide when all entries are in the past |

---

## 12. Making the Agent Smarter Over Time

Add or maintain these for continuous improvement:

1. **Event intake form** (Notion/Google Sheet) with fields from Section 2A  
2. **Cloudinary folder convention** e.g. `nbcfc/events/2026/`  
3. **Monthly content calendar** shared with the agent  
4. **Single source for service times** referenced in copy  
5. **Cursor rules** in `.cursor/rules/` for new pages or campaigns  
6. **This doc** — update when workflows or integrations change  

---

## 13. Related Docs Index

| File | Topic |
|------|-------|
| `README.md` | Stack, scripts, structure |
| `BRAND_GUIDELINES.md` | Brand compliance |
| `DEPLOYMENT_GUIDE.md` | Hosting & env vars |
| `FEATURES_GUIDE.md` | Staff-facing feature overview |
| `EMAIL_FORMS.md` | Form endpoints & email |
| `BACKEND_SETUP.md` | API & database |
| `RESPONSIVE_PAGES_AUDIT.md` | Mobile breakpoints |
| `SECTION_SPACING_AUDIT.md` | Layout rhythm |

---

**Maintained by:** NBCFC digital team  
**Last updated:** June 2026  
**Questions:** Update this doc when a workflow changes — the agent reads it on every relevant task.
