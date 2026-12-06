// Website Health Console — the manifest.
//
// This file is the ONLY thing the checker is allowed to fetch. It is a fixed,
// hand-curated list, shipped with the code. Nothing a visitor types ever
// reaches the fetcher, which is what keeps the console from becoming a
// "make the server request any URL" (SSRF) hole. To check a new URL, add it
// here and deploy — that is deliberate friction.
//
// Two shapes:
//   • `path` — a path on our own site (resolved against the site origin).
//     Used for pages, redirect sources, API routes and downloadable files.
//   • `url`  — an absolute external URL (giving rails, forms, socials).
//
// `expect` lists HTTP statuses that are a *pass* for this entry even though
// they are not 2xx — POST-only endpoints legitimately answer 405 to a GET,
// for example. Anything not listed and ≥ 400 is reported as broken.
//
// Labels are written for a non-technical reader: the owner shares this screen
// with management, so a row must be understandable without knowing what
// "3xx" means.

export type CheckKind = 'page' | 'redirect' | 'file' | 'api' | 'external' | 'payment' | 'music';

export type ManifestEntry = {
  /** Stable id. Must be unique across the whole manifest. */
  id: string;
  /** Plain-language name shown in the table. */
  label: string;
  /** Internal path (resolved against the site origin). */
  path?: string;
  /** Absolute external URL. */
  url?: string;
  kind: CheckKind;
  /** HTTP statuses that count as a pass in addition to 2xx. */
  expect?: number[];
  /** Short note shown under the label. */
  note?: string;
};

export type ManifestGroup = {
  id: string;
  label: string;
  blurb: string;
  entries: ManifestEntry[];
};

export const MANIFEST: ManifestGroup[] = [
  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'pages',
    label: 'Website pages',
    blurb: 'Every public page a visitor can open. A red row here means a page people use is down.',
    entries: [
      { id: 'page-home', label: 'Home', path: '/', kind: 'page' },
      { id: 'page-about', label: 'About', path: '/about', kind: 'page' },
      { id: 'page-about-pastors', label: 'About — our pastors', path: '/about/pastors', kind: 'page' },
      { id: 'page-about-story', label: 'About — our story', path: '/about/story', kind: 'page' },
      { id: 'page-visit', label: 'Plan your visit', path: '/visit', kind: 'page' },
      { id: 'page-new-believers', label: 'New believers', path: '/new-believers', kind: 'page' },
      { id: 'page-baptism', label: 'Baptism', path: '/baptism', kind: 'page' },
      { id: 'page-growth-track', label: 'Growth track', path: '/growth-track', kind: 'page' },
      { id: 'page-small-groups', label: 'Small groups', path: '/small-groups', kind: 'page' },
      { id: 'page-groups', label: 'Groups', path: '/groups', kind: 'page' },
      { id: 'page-next-steps', label: 'Next steps', path: '/next-steps', kind: 'page' },
      { id: 'page-serving', label: 'Serving', path: '/serving', kind: 'page' },
      { id: 'page-events', label: 'Events', path: '/events', kind: 'page' },
      { id: 'page-sermons', label: 'Sermons', path: '/sermons', kind: 'page' },
      { id: 'page-streaming', label: 'Live streaming', path: '/streaming', kind: 'page' },
      { id: 'page-giving', label: 'Giving', path: '/giving', kind: 'page' },
      { id: 'page-pledge', label: 'Vision 27 pledge', path: '/pledge', kind: 'page' },
      { id: 'page-new-building-project', label: 'New building project', path: '/new-building-project', kind: 'page' },
      { id: 'page-kids', label: 'Kids', path: '/kids', kind: 'page' },
      { id: 'page-youth', label: 'Youth (418)', path: '/youth', kind: 'page' },
      { id: 'page-worship', label: 'Worship', path: '/worship', kind: 'page' },
      { id: 'page-locations', label: 'Locations', path: '/locations', kind: 'page' },
      { id: 'page-contact', label: 'Contact', path: '/contact', kind: 'page' },
      { id: 'page-resources', label: 'Resources', path: '/resources', kind: 'page' },
      { id: 'page-statement-of-faith', label: 'Statement of faith', path: '/statement-of-faith', kind: 'page' },
      { id: 'page-privacy-policy', label: 'Privacy policy', path: '/privacy-policy', kind: 'page' },
      { id: 'page-disclaimer', label: 'Disclaimer', path: '/disclaimer', kind: 'page' },
      { id: 'page-sbi', label: 'Supernatural Bible Institute', path: '/supernatural-bible-institute', kind: 'page' },
      { id: 'page-nbcfc-cares', label: 'NBCFC Cares', path: '/nbcfc-cares', kind: 'page' },
      { id: 'page-store', label: 'Store', path: '/store', kind: 'page' },
      { id: 'page-products', label: 'Products', path: '/products', kind: 'page' },
      { id: 'page-series-victorious', label: 'Series — The Key to a Victorious Life', path: '/resources/series/the-key-to-a-victorious-life', kind: 'page' },
      { id: 'page-easter', label: 'Easter (seasonal)', path: '/easter', kind: 'page', note: 'Seasonal — verify the date still applies.' },
      { id: 'page-week-of-prayer', label: 'Week of Prayer (dated)', path: '/week-of-prayer', kind: 'page', note: 'Dated page — 14–19 Sep 2026.' },
      { id: 'page-heartbeat-promo', label: 'Heartbeat Conference promo (dated)', path: '/heartbeat-conference-promo', kind: 'page', note: 'Dated page.' },
      { id: 'page-promo', label: 'Promo (dated)', path: '/promo', kind: 'page', note: 'Dated page.' },
      { id: 'page-kids-survey', label: 'Kids church survey', path: '/kids-church-survey', kind: 'page' },
      { id: 'page-survey', label: 'Survey', path: '/survey', kind: 'page' },
      { id: 'page-beyond-survey', label: 'Beyond survey', path: '/Beyond-survey', kind: 'page', note: 'Redirect target — currently broken.' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'redirects',
    label: 'Redirects',
    blurb: 'Old links that should bounce to a live page. The checker follows each one to where it lands.',
    entries: [
      { id: 'rd-new-believer', label: '/new-believer → /new-believers', path: '/new-believer', kind: 'redirect' },
      { id: 'rd-newbelievers', label: '/newbelievers → /new-believers', path: '/newbelievers', kind: 'redirect' },
      { id: 'rd-NewBelievers', label: '/NewBelievers → /new-believers', path: '/NewBelievers', kind: 'redirect' },
      { id: 'rd-series-survey', label: '/SeriesDiscussionsSurvey → /Beyond-survey', path: '/SeriesDiscussionsSurvey', kind: 'redirect', note: 'Points at a page that is currently 404.' },
      { id: 'rd-manifest', label: '/manifest.json → /manifest.webmanifest', path: '/manifest.json', kind: 'redirect' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'downloads',
    label: 'Downloads',
    blurb: 'Every PDF, Word and Excel file the site offers. A red row means a download link is dead.',
    entries: [
      { id: 'dl-annual-report', label: 'Annual Report 2026', path: '/Annual-Report-2026.pdf', kind: 'file' },
      { id: 'dl-confessions', label: 'Confessions for Finances', path: '/Confessions-for-Finances.pdf', kind: 'file' },
      { id: 'dl-good-news', label: 'Good News booklet', path: '/Good-news-booklet.pdf', kind: 'file' },
      { id: 'dl-budget', label: 'Monthly budget template (Excel)', path: '/Monthly Budget Template.xlsx', kind: 'file', note: 'The budgeting tool on /resources.' },
      { id: 'dl-soul-winning', label: 'Soul winning script', path: '/Soul winning script.pdf', kind: 'file' },
      { id: 'dl-wonderful-counsellor', label: 'Wonderful Counsellor — Discussion Guide', path: '/Wonderful Counsellor - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-el-gibbor', label: 'El Gibbor — Discussion Guide', path: '/El Gibbor - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-victorious-1', label: 'The Key to a Victorious Life — Part 1', path: '/The Key to a Victorious Life - Part 1.pdf', kind: 'file' },
      { id: 'dl-victorious-2', label: 'The Key to a Victorious Life — Part 2', path: '/The Key to a Victorious Life - Part 2.pdf', kind: 'file' },
      { id: 'dl-victorious-3', label: 'The Key to a Victorious Life — Part 3', path: '/The Key to a Victorious Life - Part 3.pdf', kind: 'file' },
      { id: 'dl-biblical-framework', label: 'A Biblical Framework for Wealth — Discussion Guide', path: '/A Biblical Framework for Wealth - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-covenant-keys', label: 'Covenant Keys to Come Out of Debt — Discussion Guide', path: '/Covenant Keys to Come Out of Debt - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-designed', label: 'Designed to Make a Difference', path: '/Designed to Make a Difference.pdf', kind: 'file' },
      { id: 'dl-discovering-purpose', label: 'Discovering your Purpose — Ps Nicky', path: '/Discovering your Purpose - Ps Nicky.docx', kind: 'file' },
      { id: 'dl-discussion-guide', label: 'Discussion guide', path: '/Discussion guide.pdf', kind: 'file' },
      { id: 'dl-share-faith', label: 'How to share your faith', path: '/How to share your faith.docx', kind: 'file' },
      { id: 'dl-healthy-community', label: 'How to build healthy community', path: '/How_to_build_healthy_community.docx', kind: 'file' },
      { id: 'dl-legacy-sunday', label: 'Legacy Sunday — Discussion Guide', path: '/Legacy Sunday - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-pray-first', label: 'Pray First, Acts Second', path: '/Pray%20First%2C%20Acts%20Second.pdf', kind: 'file', note: 'Not linked from any page currently — an archived asset.' },
      { id: 'dl-architecture-favor', label: 'The Architecture of Favor — Discussion Guide', path: '/The Architecture of Favor - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-unmerited-favor', label: 'The Unmerited Favor of God — Discussion Guide', path: '/The Unmerited Favor of God - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-presence-culture', label: 'When His Presence Becomes Our Culture — Discussion Guide', path: '/When His Presence Becomes Our Culture - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-hope-walks-in', label: 'When Hope Walks In — Discussion Guide', path: '/When Hope Walks In - Discussion Guide.pdf', kind: 'file' },
      { id: 'dl-wisdom-wealth', label: 'Wisdom That Leads to Wealth — Discussion Guide', path: '/Wisdom That Leads to Wealth - Discussion Guide.pdf', kind: 'file' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'giving',
    label: 'Giving & payments',
    blurb: 'Where money moves. These must never break.',
    entries: [
      { id: 'pay-snapscan', label: 'SnapScan giving QR', url: 'https://pos.snapscan.io/qr/PXMP4148', kind: 'payment' },
      { id: 'pay-payfast', label: 'PayFast checkout', url: 'https://payment.payfast.io/eng/process', kind: 'payment', expect: [200, 301, 302, 400, 405], note: 'POST endpoint — a 405 here is expected.' },
      { id: 'pay-payfast-notify', label: 'PayFast notify webhook', path: '/api/payfast/notify', kind: 'payment', expect: [400, 401, 405], note: 'POST-only webhook — a 405/400 here is expected.' },
      { id: 'pay-return', label: 'Payment return page', path: '/giving/return', kind: 'payment' },
      { id: 'pay-cancel', label: 'Payment cancel page', path: '/giving/cancel', kind: 'payment' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'forms',
    label: 'Forms & registrations',
    blurb: 'Every outside form the site sends people to — sign-ups, registrations, surveys.',
    entries: [
      { id: 'form-cc-1167472', label: 'ChurchCenter form 1167472', url: 'https://nbcfc.churchcenter.com/people/forms/1167472', kind: 'external' },
      { id: 'form-cc-146048', label: 'ChurchCenter form 146048', url: 'https://nbcfc.churchcenter.com/people/forms/146048', kind: 'external' },
      { id: 'form-cc-229113', label: 'ChurchCenter form 229113', url: 'https://nbcfc.churchcenter.com/people/forms/229113', kind: 'external' },
      { id: 'form-cc-358816', label: 'ChurchCenter form 358816', url: 'https://nbcfc.churchcenter.com/people/forms/358816', kind: 'external' },
      { id: 'form-cc-693056', label: 'ChurchCenter form 693056', url: 'https://nbcfc.churchcenter.com/people/forms/693056', kind: 'external' },
      { id: 'form-cc-786174', label: 'ChurchCenter form 786174', url: 'https://nbcfc.churchcenter.com/people/forms/786174', kind: 'external' },
      { id: 'form-cc-883713', label: 'ChurchCenter form 883713', url: 'https://nbcfc.churchcenter.com/people/forms/883713', kind: 'external' },
      { id: 'form-cc-groups', label: 'ChurchCenter — find a group', url: 'https://nbcfc.churchcenter.com/groups/unique?enrollment=open_signup%2Crequest_to_join&filter=enrollment', kind: 'external', note: 'Currently 404 on ChurchCenter.' },
      { id: 'form-reg-3397077', label: 'ChurchCenter registration 3397077', url: 'https://nbcfc.churchcenter.com/registrations/events/3397077', kind: 'external' },
      { id: 'form-reg-3397083', label: 'ChurchCenter registration 3397083', url: 'https://nbcfc.churchcenter.com/registrations/events/3397083', kind: 'external' },
      { id: 'form-reg-3397085', label: 'ChurchCenter registration 3397085', url: 'https://nbcfc.churchcenter.com/registrations/events/3397085', kind: 'external' },
      { id: 'form-reg-3418822', label: 'ChurchCenter registration 3418822', url: 'https://nbcfc.churchcenter.com/registrations/events/3418822', kind: 'external' },
      { id: 'form-reg-3546991', label: 'ChurchCenter registration 3546991', url: 'https://nbcfc.churchcenter.com/registrations/events/3546991', kind: 'external' },
      { id: 'form-reg-3657305', label: 'ChurchCenter registration 3657305', url: 'https://nbcfc.churchcenter.com/registrations/events/3657305', kind: 'external' },
      { id: 'form-reg-3742192', label: 'ChurchCenter registration 3742192', url: 'https://nbcfc.churchcenter.com/registrations/events/3742192', kind: 'external' },
      { id: 'form-reg-3990373', label: 'ChurchCenter registration 3990373', url: 'https://nbcfc.churchcenter.com/registrations/events/3990373', kind: 'external' },
      { id: 'form-jotform-1', label: 'JotForm 251961583403054', url: 'https://form.jotform.com/251961583403054', kind: 'external' },
      { id: 'form-jotform-2', label: 'JotForm 262283975897075', url: 'https://form.jotform.com/262283975897075', kind: 'external' },
      { id: 'form-ms', label: 'Microsoft Forms response page', url: 'https://forms.cloud.microsoft/pages/responsepage.aspx?id=qwciFJArS0uKbHgkJ4xjR58RQVtWu3pIqmseB_gsX51UOVBSNlI3VEEzN0laUVdERlpYN1BKQlhLNy4u&route=shorturl', kind: 'external' },
      { id: 'form-quicket-youth', label: 'Quicket — Beyond Youth Conference', url: 'https://www.quicket.co.za/events/376600-beyond-youth-conference', kind: 'external' },
      { id: 'form-quicket-kids', label: 'Quicket — Beyond Kids Conference', url: 'https://www.quicket.co.za/events/378276-beyond-kids-conference/', kind: 'external' },
      { id: 'form-quicket-heartbeat', label: 'Quicket — Heartbeat Conference 2026', url: 'https://www.quicket.co.za/events/381442-heartbeat-conference-2026/', kind: 'external' },
      { id: 'form-quicket-heartbeat-kids', label: 'Quicket — Heartbeat Kids Conference', url: 'https://www.quicket.co.za/events/387909-heartbeat-kids-conference/', kind: 'external' },
      { id: 'form-zoom', label: 'Zoom meeting link', url: 'https://us02web.zoom.us/j/7204060000?omn=87116672025', kind: 'external', note: 'Zoom links expire — a red row may be a closed meeting, not a bug.' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'external',
    label: 'Social, maps & streaming',
    blurb: 'Off-site places the site links to. A "protected" row is reachable but blocks automated checks.',
    entries: [
      { id: 'ext-fb-church', label: 'Facebook — NBCFC City Church', url: 'https://www.facebook.com/nbcfccitychurch', kind: 'external' },
      { id: 'ext-fb-psnicky', label: 'Facebook — Ps Nicky', url: 'https://www.facebook.com/psnicky/', kind: 'external' },
      { id: 'ext-fb-pslillian', label: 'Facebook — Ps Lillian', url: 'https://www.facebook.com/pslillian', kind: 'external' },
      { id: 'ext-ig-nbcfc', label: 'Instagram — NBCFC', url: 'https://www.instagram.com/Nbcfc/', kind: 'external' },
      { id: 'ext-ig-418', label: 'Instagram — 418 Youth', url: 'https://www.instagram.com/418yth/', kind: 'external' },
      { id: 'ext-ig-nicky', label: 'Instagram — Nicky van der Westhuizen', url: 'https://www.instagram.com/nickyvanderwesthuizen_/', kind: 'external' },
      { id: 'ext-ig-lilly', label: 'Instagram — Lilly Grace West', url: 'https://www.instagram.com/lilly_gracewest/', kind: 'external' },
      { id: 'ext-ig-nj', label: 'Instagram — NJ West', url: 'https://www.instagram.com/njwest_the3rd/', kind: 'external' },
      { id: 'ext-ig-tyneal', label: 'Instagram — Tyneal West', url: 'https://www.instagram.com/tyneal_west/', kind: 'external' },
      { id: 'ext-threads-418', label: 'Threads — 418 Youth', url: 'https://www.threads.com/@418yth', kind: 'external' },
      { id: 'ext-yt-nbcfc', label: 'YouTube — NBCFC online', url: 'https://www.youtube.com/@NBCFConline', kind: 'external' },
      { id: 'ext-yt-nbcfc-live', label: 'YouTube — NBCFC live', url: 'https://www.youtube.com/@NBCFConline/live', kind: 'external' },
      { id: 'ext-yt-newbeginnings', label: 'YouTube — New Beginnings', url: 'https://www.youtube.com/@NewBeginningsCFC', kind: 'external' },
      { id: 'ext-yt-nicky', label: 'YouTube — Nicky van der Westhuizen', url: 'https://www.youtube.com/@NickyvanderWesthuizen', kind: 'external' },
      { id: 'ext-whatsapp', label: 'WhatsApp chat link', url: 'https://wa.me/27824888582', kind: 'external' },
      { id: 'ext-mysmi', label: 'MySMI (Apostle Nicky\'s ministry)', url: 'https://mysmi.tv/', kind: 'external' },
      { id: 'ext-bible', label: 'Bible — Matthew 28:19–20', url: 'https://www.bible.com/bible/59/MAT.28.19-20', kind: 'external' },
      { id: 'ext-map-search', label: 'Google Maps — directions', url: 'https://www.google.com/maps/search/?api=1&query=5+Huckleberry+Road+Freeway+Park+Boksburg+South+Africa', kind: 'external' },
      { id: 'ext-map-place', label: 'Google Maps — NBCFC place', url: 'https://www.google.com/maps/place/Nbcfc/@-26.26434,28.237633,15z', kind: 'external' },
      { id: 'ext-map-q', label: 'Google Maps — Boksburg address', url: 'https://maps.google.com/?q=5+Huckleberry+Road+Freeway+Park+Boksburg', kind: 'external' },
      { id: 'ext-streamworks', label: 'Streamworks live player', url: 'https://assetcdn.streamworks.co.za/streamworksplayer.html?file=https://origin1.streamworks.co.za/live_abr/nbcfc_1/playlist.m3u8', kind: 'external', note: 'Host does not resolve on public DNS — the provider may have moved.' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'music',
    label: 'Music',
    blurb: 'Album links on the worship and sermons pages.',
    entries: [
      { id: 'mus-everlasting', label: 'Everlasting God (Live)', url: 'https://music.apple.com/za/album/everlasting-god-live/1802566814', kind: 'music' },
      { id: 'mus-face-to-face', label: 'Face to Face (single)', url: 'https://music.apple.com/za/album/face-to-face-single/1659585796', kind: 'music' },
      { id: 'mus-his-presence', label: 'His Presence', url: 'https://music.apple.com/za/album/his-presence/1748728148', kind: 'music' },
      { id: 'mus-let-heaven', label: 'Let Heaven Come (instrumental EP)', url: 'https://music.apple.com/za/album/let-heaven-come-instrumental-ep/1735703447', kind: 'music' },
      { id: 'mus-revival-fire', label: 'Revival Fire Fall (single)', url: 'https://music.apple.com/za/album/revival-fire-fall-single/1655131454', kind: 'music' },
      { id: 'mus-roots', label: 'Roots (Live)', url: 'https://music.apple.com/za/album/roots-live/6772036549', kind: 'music' },
      { id: 'mus-this-is-that', label: 'This Is That Revival (Live)', url: 'https://music.apple.com/za/album/this-is-that-revival-live-from-freeway-park-south-africa/1689576973', kind: 'music' },
      { id: 'mus-this-is-that-2', label: 'This Is That Revival Vol. 2', url: 'https://music.apple.com/za/album/this-is-that-revival-vol-2-live-from-freeway-park-south/1702146006', kind: 'music' },
      { id: 'mus-yahweh', label: 'Yahweh Will Manifest Himself (single)', url: 'https://music.apple.com/za/album/yahweh-will-manifest-himself-single/1687301478', kind: 'music' },
      { id: 'mus-spotify', label: 'Spotify album', url: 'https://open.spotify.com/album/4ZTIcLBALRwBzLDTyVavSc', kind: 'music' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    id: 'api',
    label: 'Site data & feeds',
    blurb: 'The site\'s own feeds and files that other systems read.',
    entries: [
      { id: 'api-events', label: 'Events feed', path: '/api/events', kind: 'api' },
      { id: 'api-events-json', label: 'Events JSON', path: '/api/events.json', kind: 'api' },
      { id: 'api-sermons', label: 'Sermons feed', path: '/api/sermons', kind: 'api' },
      { id: 'api-sermons-json', label: 'Sermons JSON', path: '/api/sermons.json', kind: 'api' },
      { id: 'api-ministries', label: 'Ministries feed', path: '/api/ministries', kind: 'api' },
      { id: 'api-itunes', label: 'Music feed (iTunes)', path: '/api/itunes', kind: 'api', expect: [400], note: 'Needs a ?path= parameter — a 400 here is expected.' },
      { id: 'api-youtube', label: 'YouTube feed', path: '/api/youtube', kind: 'api' },
      { id: 'api-sitemap', label: 'Sitemap (SEO)', path: '/sitemap.xml', kind: 'api' },
      { id: 'api-robots', label: 'robots.txt', path: '/robots.txt', kind: 'api' },
      { id: 'api-manifest', label: 'Web app manifest', path: '/manifest.webmanifest', kind: 'api' },
    ],
  },
];

/** Every entry, flattened, with its group — convenient for counting. */
export function allEntries(): Array<ManifestEntry & { group: string; groupLabel: string }> {
  const out: Array<ManifestEntry & { group: string; groupLabel: string }> = [];
  for (const group of MANIFEST) {
    for (const entry of group.entries) {
      out.push({ ...entry, group: group.id, groupLabel: group.label });
    }
  }
  return out;
}
