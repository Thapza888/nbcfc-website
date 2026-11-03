// Whether the pledge section is shown on the New Building Project page.
//
// ONE switch. Flip the constant, rebuild, and the section comes back exactly as
// it was — nothing was deleted when it was hidden.
//
// Hidden on 3 November 2026 at the client's request, after the pledge system
// passed end-to-end testing on the live site. The reason is presentational, not
// technical: pledges are not being invited from the congregation yet.
//
// SCOPE — this hides the pledge section ONLY. It is not the campaign page.
//
// While false, hidden:
//   • <PledgeSection /> on /new-building-project — the barometer console, the
//     pledge heading and copy, and the pledge form with its sticky mobile CTA.
//     The component is not rendered, so its lazy chunk is never even requested.
//   • the #pledge anchor inside that page, since the section carrying it is gone
//   • /pledge — the short QR URL now redirects to the campaign page instead of
//     to an anchor that would no longer exist
//
// While false, deliberately still public and unchanged:
//   • /new-building-project itself — hero, Vision, Why We're Building, Current
//     Progress, Project Overview and the "Partner With Us" giving section
//   • the "New Building" entry in the header, desktop dropdown, mobile menu and
//     search palette, because the page is still there to visit
//   • /new-building-project in sitemap.xml
//   • the "Building Project" card on /giving, which links to the page
//   • the "Give Now" button on the page, which goes to /giving
//
// Admin and data are never affected, in either state:
//   • /admin/pledge and /admin/login keep working
//   • the pledges and campaign_settings tables and every row in them
//   • the pledge API routes, so nothing 500s if something still calls them
//
// Making it visible again is this one line. There is no re-do: it is a switch,
// not a removal.

export const PLEDGE_SECTION_VISIBLE = false;
