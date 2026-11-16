# NBCFC Navigation Refresh — Discovery

Status: COMPLETE

## Goal

Make the navigation feel current and easier to scan by adding a clear, consistent icon style that fits NBCFC. The first design focus is the mobile drawer shown in the supplied screenshot; the desktop navigation should use the same icon language where it improves recognition. Keep every current navigation name, link, and action unchanged.

Success means visitors can spot where to plan a visit, find children’s and youth information, watch sermons, and reach the other existing sections without guessing what an icon means. Icons support the words; they do not replace them.

## Audience

Design for the people already served by the site:

- First-time visitors checking service times, location, and what to expect.
- Parents and families looking for kids and youth information.
- Existing church members looking for next steps, ministries, events, and resources.
- Online visitors looking for sermons and worship.
- People looking for prayer, care, or contact details.

These are task groups inferred from NBCFC’s current pages and navigation, not the result of a new visitor survey. Do not present them as measured audience research.

## Brand assets

- Use the existing NBCFC logo and current brand tokens; do not make a new logo or introduce a new color palette.
- Follow the current dark-first interface and existing teal colors, with light-theme support preserved.
- Use the existing Lucide icon library already imported by the header. Keep one simple line-icon style, consistent size and stroke weight.
- No separate approved icon pack or new visual assets were supplied. Icons are part of the design proposal and must be shown for approval before implementation.

## Content ownership

- Existing NBCFC navigation labels, links, dropdown contents, and calls to action are the source of truth.
- Keep the top-level names exactly as they are now: About, Next Gen, Next Steps, Watch & Listen, Ministries.
- Keep the existing submenu names, destinations, and action text unchanged.
- The site owner approves the visual design before implementation. No new church claims or navigation copy will be written.

## Hard constraints

- Preserve all current names, URLs, navigation order, and actions. This is a visual and usability refresh, not an information-architecture change.
- Keep visible text labels beside icons. Do not make visitors learn icons or depend on hover to discover a label.
- Preserve the mobile drawer’s close control, expandable groups, Plan Your Visit and Give Online actions, and lower utility/contact links.
- Use NBCFC design tokens and support both dark and light themes.
- Meet WCAG 2.2 AA: keyboard access, visible focus, readable contrast, and touch targets of at least 24 × 24 CSS pixels; aim for 44 × 44 pixels for the main touch controls.
- Keep the current shared-header rendering and behavior; navigation is site-wide, not a new route. The existing header is a client component because it owns the drawer and menu interactions. No new client-side code should be added unless required for an interaction.
- Start with a design preview. Do not edit or deploy the site until the owner approves that preview.

## Deadline

No fixed date. Research and show the design proposal first; implement only after approval.

## Research basis and design direction

Nielsen Norman Group’s *Icon Usability* guidance says most icons are not universal, text labels should remain visible, and icons should be simple and recognizable. It also notes that desktop has more competing visual content, so hiding navigation behind icons can reduce discoverability. Source: https://www.nngroup.com/articles/icon-usability/ (accessed 16 November 2026).

Apply that guidance to NBCFC: keep desktop navigation visible; in the mobile drawer, give each existing group and destination a restrained, matching icon beside its existing label. Keep the current hierarchy and calls to action. Use teal for the active or focused state, not as decoration on every icon. The icons should make the menu easier to scan without making the text harder to read.

This is desk research plus inspection of NBCFC’s current navigation and content. It is not a substitute for testing with NBCFC visitors; that limitation must be stated in the proposal.
