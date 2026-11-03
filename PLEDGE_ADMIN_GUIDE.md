# Pledge — admin guide

One page. Three jobs. Read once.

The feature is a **pledge intent-capture** page on the New Building Project site,
plus the back-office tools to update the **Received to date** barometer and
manage the pledge ledger. This guide is for the church-office staff who
operate it weekly.

---

## 1. Where it lives

| URL | Purpose |
|---|---|
| `/new-building-project` | The public campaign page — hero, Vision, Why We're Building, Current Progress, Project Overview, Partner With Us. **Live and public.** |
| `/new-building-project#pledge` | The pledge section at the foot of that page. **Currently hidden.** |
| `/pledge` | Short URL, QR-coded on cards and slides. Normally lands on the pledge section; while hidden it opens the campaign page instead. |
| `/admin/pledge` | Back-office. Behind email + password sign-in. **Always works.** |
| `/admin/login` | Email + password sign-in. No emailed link. |

> **Only the pledge section is hidden, not the page.** The campaign page is still
> public and still linked from the *New Building* menu item and the *Building
> Project* card on *Giving* — visitors can read about the project and give
> through the *Giving* page as normal. What is gone for now is the pledge
> barometer and the pledge form at the bottom of the page, because pledges are
> not being invited yet. **The back-office is unaffected** — sign in at
> `/admin/login` and everything is exactly where this guide says it is. To bring
> the section back, see §9.

---

## 2. The two measures

A visitor sees **one card** — not two separate progress bars. Inside it:

- the **Pledged** figure, in large type (the headline number, and the one that
  climbs on its own), and the **Received** figure one step smaller;
- below them, **two bars of identical width**, both measured against the same
  `R0 → goal` scale, so the shorter bar is visibly shorter than the longer one.

| Measure | Reads from | Updated by | Visible to public |
|---|---|---|---|
| **Pledged** | `SUM(Pledge.total_cents)` excluding soft-deleted rows | every successful pledge submission, automatically | yes |
| **Received** | `CampaignSettings.received_cents` | the church office, weekly or monthly | yes |

**Per §7 of `DESIGN.md`:** no individual pledger names or amounts ever
appear publicly. Only totals.

The percentages are honest. A bar is **capped at the end of its track and never
overshoots it**; a campaign past its goal says so in words — *"112% — over
target"*, in the warning colour — while the bar itself stops at the goal line.
The figure you read is always the real one.

**While the pledge section is on screen the page re-reads the totals every
30 seconds** and refreshes once when a backgrounded phone is unlocked again.
So the figure a visitor is looking at keeps climbing as pledges arrive
during the service — it is not frozen at their first page load. Nothing polls
while the section is off screen.

> The screenshots in this guide are real captures of the built admin, taken
> through the actual sign-in flow.

---

## 3. How to update **Received to date**

This is the only manual update. Once a week (or once a month), finance tells
you the figure in rands. Five minutes.

![Sign in to admin](docs/pledge-admin-1-signin.png)

1. Open `/admin/login` (or `/admin/pledge`, which sends you there). Enter your
   admin email and your password, then press **Sign in**. There is no emailed
   link — the password you were given is the whole credential.
   Five wrong attempts locks that address for 15 minutes. While locked, every
   attempt is refused regardless of the password, and the lock does not get
   extended by retrying — so the simplest thing is to wait the 15 minutes.

![Campaign settings card](docs/pledge-admin-2-settings.png)

2. The first card is **Campaign barometer settings**. Fields:
   - **Goal (R)** — the project target. Already pre-filled; change only when finance re-baselines.
   - **Received to date (R)** — type this week's figure. Whole Rands.
   - **Section heading**, **Section body**, **Hero image URL** — copy and image the visitor sees. Optional, defaulted to strong language.

3. Click **Save**. The page reloads; the small line under the form reads
   *"Last updated: 20 November 2026 · by admin@nbcfc.org.za"* with the
   server timestamp and your admin address.

![Barometer updated](docs/pledge-admin-3-barometer.png)

4. Open `/new-building-project#pledge` in another tab to verify the new
   figure shows. Both figures are read at first paint; the **Received** one
   animates to its new length unless the device asks for reduced motion.

---

## 4. How to manage the **Pledge ledger**

![Pledges ledger](docs/pledge-admin-4-ledger.png)

The second card is the **Pledges ledger**.

- Filter buttons: **Active / All / Deleted** — toggle to inspect deleted.
  There is **no un-delete in the UI on purpose** (an accidental tap must not
  resurrect a pledge into the public total). Recovery requires your developer
  to clear `deletedAt` on that row directly in the database.
- Search: name or email (`%`-substring, case-insensitive).
- **Export CSV** downloads a finance-ready file with: id, created date,
  first name, surname, email, monthly cents, total cents, deleted-at.

### Edit a row

Click **Edit** in the row. A modal opens with the same fields as the form,
but **save** mutates without re-sending emails. Use this for typos, not for
double pledges.

### Delete (soft) a row

Click **Delete**. The row stays in the database but is excluded from
`SUM(Pledge.total_cents)` — total never drops unexpectedly to zero from a
soft-delete.

### Pre-launch wipe

The third card, **Pre-launch wipe**, is destructive on purpose.

![Pre-launch wipe](docs/pledge-admin-5-wipe.png)

The Saturday before launch:

1. Confirm finance has reconciled everything you want kept.
2. Type `WIPE` in the input (uppercase, no quotes).
3. Click **Wipe all active pledges**. Confirm the second `confirm()` dialog.
4. The page reloads. The Pledged barometer now reads R0.

There is **no undo** via this interface. Wiped rows remain in the database
with a `deletedAt` stamp; recovers via direct SQL by your developer if
truly needed.

---

## 5. Configuration checklist

Before launch, confirm the following env vars are set in Vercel:

```
SESSION_SECRET=<48 bytes of random base64>
ADMIN_PASSWORD_HASHES=<email>:scrypt|16384|8|1|...;<email>:scrypt|16384|8|1|...
OFFICE_EMAIL=thapelo@nbcfc.org.za
NEXT_PUBLIC_SITE_URL=https://www.nbcfc.co.za
DATABASE_URL=<Neon pooled connection string>
RESEND_API_KEY=<Resend key>
RESEND_FROM=NBCFC <no-reply@nbcfc.co.za>
```

Set with `node scripts/hash-admin-password.mjs`, which writes the line to
`.env.local` and prints the command to push it to Vercel. Run it once per
admin. **The keys of `ADMIN_PASSWORD_HASHES` are the admin list** — an address
with no hash in it cannot sign in, no matter what else is configured.

There is **no CAPTCHA** and **no emailed sign-in link**. `RECAPTCHA_SECRET` and
`NEXT_PUBLIC_RECAPTCHA_SITE_KEY` are deliberately absent and nothing reads them.
`ADMIN_EMAILS` is also no longer read — `ADMIN_PASSWORD_HASHES` superseded it.

> **`OFFICE_EMAIL` is currently `thapelo@nbcfc.org.za`, not `office@`.** A live
> end-to-end test showed `office@nbcfc.org.za` **bounces** — it is not a
> deliverable mailbox, while `admin@` and `thapelo@` on the same domain both
> deliver. Resend has since **suppressed** it, which is silent: no bounce notice
> reaches anyone. Notifications are routed to a working address so the alert
> actually arrives. Change this the moment the office has a real mailbox, and
> send one test pledge to confirm before trusting it.

Without one of these, the page renders correctly but:

| Missing | What the visitor sees | What the office sees |
|---|---|---|
| `DATABASE_URL` | pledge submit returns "we could not save your pledge" | totals show zero |
| `ADMIN_PASSWORD_HASHES` or `SESSION_SECRET` | — | login page shows "Admin sign-in is not configured" warning |
| a hash for *your* address | — | "Email or password is incorrect", and it will be correct — the address simply has no credential |
| `RESEND_API_KEY` | pledge saves, but no confirmation email arrives | no new-pledge notification |
| `OFFICE_EMAIL` | — | notification is logged instead of sent |

Spam protection on the pledge form, for reference: a hidden honeypot field, a
same-origin check, a limit of 10 submissions per IP per 15 minutes and 20 per
email address per hour, and a two-minute window in which an identical pledge
from the same address is counted only once. There is no CAPTCHA, so a determined
attacker can still add junk rows — delete them in the ledger, or use **Wipe**
before launch to clear everything at once.

---

## 6. The migration

Run once, on the production database, before launch:

```bash
npx prisma migrate deploy
```

This applies `prisma/migrations/20261102150000_add_pledge_campaign/` which
adds the two new tables (`pledges`, `campaign_settings`). It touches
nothing else.

---

## 7. What not to do

- **Don't** edit pledges through a SQL client unless you know the audit
  implications. The UI is the supported path.
- **Don't** rotate `SESSION_SECRET` while office staff are signed in —
  every active session invalidates without warning.
- **Don't** widen `ADMIN_PASSWORD_HASHES` casually. Its keys are the admin
  list, so adding a hash for an address is the same act as granting that
  address admin.
- **Don't** reuse a password from somewhere else. The hash is the only thing
  standing between the public internet and the ledger.

---

## 8. Where things live in code

| Concern | File |
|---|---|
| Public POST + GET | `src/app/api/pledge/{route,public/route}.ts` |
| Admin auth (password sign-in, signout) | `src/app/api/admin/auth/{password/route,signout/route}.ts` |
| Admin ledger | `src/app/api/admin/{pledge,campaign}/...` |
| Credential verification + lockout | `src/lib/pledge/adminAuth.ts` |
| Sessions / rate limits | `src/lib/pledge/{session,rateLimit}.ts` |
| Password-setting script | `scripts/hash-admin-password.mjs` |
| Total formatting | `src/lib/pledge/format.ts` |
| Emails (pledger + office) | `src/lib/pledge/emails.ts` |
| Components | `src/components/Pledge/{PledgeSection,PledgeConsole,PledgeForm,AdminPanel,LoginForm}.tsx` |
| Pages | `src/app/admin/{page,login/page,pledge/page}.tsx`, `src/app/pledge/route.ts` |
| Migration | `prisma/migrations/20261102150000_add_pledge_campaign/migration.sql` |
| Visual contract | `DESIGN.md` |
| The one visibility switch | `src/lib/pledge/visibility.ts` |

---

## 9. Hiding or restoring the pledge section

The pledge section is hidden by **one line**, in `src/lib/pledge/visibility.ts`:

```
export const PLEDGE_SECTION_VISIBLE = false;     ← section hidden
export const PLEDGE_SECTION_VISIBLE = true;      ← section shown
```

Change it, commit, push, and wait for the deploy. Nothing else needs editing.

**What it controls:** only `<PledgeSection />` at the foot of
`/new-building-project` — the barometer console, the pledge heading and copy, and
the pledge form with its sticky mobile button. The component is not rendered at
all, so its code is never even downloaded by the browser.

**What it deliberately does not touch:** the campaign page itself, its Vision,
Progress, Project Overview and "Partner With Us" sections, the *New Building*
menu entry, the sitemap entry, and the *Building Project* card on *Giving*. Giving
runs through `/giving` throughout and is never affected.

`/pledge` is the only other thing that changes: while the section is hidden it
opens `/new-building-project` rather than the `#pledge` anchor, since that anchor
would no longer exist. It uses a temporary redirect so that a browser or QR
scanner which followed it will not keep overriding the real destination once the
section is back.

**The admin console is never affected** in either state, so the ledger and the
Received figure stay available to you the whole time.
