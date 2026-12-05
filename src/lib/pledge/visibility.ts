// Whether the pledge section is shown on the New Building Project page.
//
// ONE switch. Flip the constant, rebuild, and the section comes back exactly as
// it was — nothing was deleted when it was hidden.
//
// History: hidden 3 November 2026, re-shown when pledges re-opened, then hidden
// again on 5 December 2026 — the owner wants the New Building page to carry no
// pledge block at all. The reason is presentational, not technical.
//
// SCOPE — this hides the pledge section on /new-building-project ONLY. It is
// NOT the campaign page.
//
//   • /pledge is a standalone page (src/app/pledge/page.tsx) and is NOT gated
//     by this switch. It keeps its own barometer (Received against the goal)
//     and is unaffected here. (An earlier version of this note claimed /pledge
//     redirects while this is false; that was only ever true while /pledge was
//     an anchor into this section. /pledge is a real route now.)
//
// While false, hidden on /new-building-project:
//   • <PledgeSection /> — the barometer console, the pledge heading and copy,
//     the "Make a pledge" CTA and the pledge form with its sticky mobile CTA.
//     The component is not rendered, so its lazy chunk is never even requested.
//   • the #pledge anchor inside that page, since the section carrying it is gone
//
// While false, deliberately still public and unchanged:
//   • /new-building-project itself — hero, Vision, Why We're Building, Current
//     Progress, Project Overview and the "Partner With Us" giving section
//   • the "New Building" entry in the header, desktop dropdown, mobile menu and
//     search palette, because the page is still there to visit
//   • /new-building-project in sitemap.xml
//   • the "Building Project" card on /giving, which links to the page
//   • the "Give Now" button on the page, which goes to /giving
//   • /pledge — the full campaign page, barometer and all
//
// Admin and data are never affected, in either state:
//   • /admin/pledge and /admin/login keep working
//   • the pledges and campaign_settings tables and every row in them
//   • the pledge API routes, so nothing 500s if something still calls them
//
// Making it visible again is this one line. There is no re-do: it is a switch,
// not a removal.

export const PLEDGE_SECTION_VISIBLE = false;
