# NBCFC Pastors Landing Page Refresh — Discovery

Status: COMPLETE

## Goal

Modernize the `/about/pastors` landing page so a first-time visitor can quickly meet the pastors, starting with the Senior Pastors. Preserve every current word, fact, link, pastor name, image source, and group order (Senior Pastors, then Founders). This is a presentation and usability redesign only.

Success means the page clearly identifies both leadership groups, presents existing portraits and biographies with stronger hierarchy, and remains easy to read and use on mobile and desktop. No new ministry claims or copy will be written.

## Audience

Primary audience: first-time visitors who want to understand who leads NBCFC before attending. Design for mobile visitors, older adults, and people who depend on readable type, keyboard access, and visible focus. This audience is the owner's stated priority, not the output of visitor research.

## Brand assets

- Keep the NBCFC logo, existing dark-first/light-theme behavior, and current semantic brand tokens.
- Retain the pastor photographs and source URLs. Do not add stock/generated portraits or change object-position/crop without the owner's approval.
- Retain the existing Lucide family where an icon remains useful; add no icon package.
- Retain the site's existing font and token system; introduce no unrelated visual theme.

## Content ownership

- `src/pages/Pastors/Pastors.tsx` is the source of truth for all visible page text, headings, names, biographies, social URLs, Mysmi.tv destination, imagery, and group order.
- Keep every word and piece of information as currently written. No correction, shortening, supplementation, reordering, or silent omission.
- The owner approves any proposed photo/crop change or factual discrepancy. None is approved by this discovery.
- Shared navigation, footer, individual pastor pages, and other routes are outside this work.

## Hard constraints

- Scope only `/about/pastors` and page-owned styling. Preserve all labels, URLs, actions, social destinations, photo sources and content order.
- Keep NBCFC tokens and both themes; no new brand palette or visual assets.
- Mobile-first at 375px; inspect 640, 768, 1024, 1280, and 1536px when verification browser is available. No horizontal overflow; keyboard focus visible; WCAG 2.2 AA text contrast and interactive target requirements.
- Existing photos are identifiable people. Do not crop differently or replace images without owner approval.
- Rendering strategy: Next.js App Router route metadata in `src/app/about/pastors/page.tsx`; imports a page-level React client component because the current page has an interactive group switcher. Preserve route metadata/server shell and add no client boundary unless an approved interaction requires it.
- Dedicated branch; design spec and G1 PASS before component code. Local preview first. No commit, push, or deploy without explicit authorization.

## Deadline

No fixed date. Complete design proposal first; implement and verify locally after G1. Owner reviews the finished local preview; production still requires a separate go-live confirmation.

## Reference research and direction

- **Church of the Highlands — Our Leadership** (`https://www.churchofthehighlands.com/about/leadership`, accessed 17 November 2026): role-first leadership hierarchy and explicit group separation. Borrow the information architecture, not the styling or the long governance lists.
- **Life.Church — Who We Are** (`https://www.life.church/who-we-are/`, accessed 17 November 2026): leadership has a distinct, clearly signposted section within the church story. Borrow the signpost, not its surrounding page layout.
- These are current-site desk inspections, not usability-tested benchmarks. Search service was unavailable; do not claim a wider benchmark study.

Design direction: editorial and people-first, using current imagery, identity, and colors. Make both groups discoverable in the document's normal flow, with Senior Pastors first and Founders second. The exact static composition is specified in `docs/design/pastors-landing.md` and requires specialist G1 approval before code.
