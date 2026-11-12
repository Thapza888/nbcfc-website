/**
 * NBCFC Worship catalog — verified against Apple Music (ZA) May 2026.
 * Each release has a matching appleCollectionId, coverUrl, and streaming links.
 */

function artwork600(url100) {
  if (!url100) return '';
  return url100.replace('100x100bb', '600x600bb');
}

/*
  Responsive ladder for Apple Music artwork.

  The catalog stores one artwork URL per release and the pages render it into
  boxes far smaller than the asset. Measured on one cover, each derivative is a
  real download with its own size:

      96x96bb    3.5 KB        320x320bb   36.5 KB
      160x160bb  8.3 KB        480x480bb   86.9 KB
      220x220bb 16.7 KB        600x600bb  128.1 KB

  Before this, every cover fetched 600x600bb — 128 KB for a grid cell that is
  ~180 CSS px on a phone and ~222 on a wide screen, and the same 128 KB again
  for the 48px mini-player thumbnail and the 40px command-palette row.

  `sizes` drives the choice; the ladder exists so the browser has something to
  choose *between*. 320 sits between 220 and 480 on purpose: a ~222 px cell at
  1x lands on 320 (36.5 KB) instead of skipping straight to 480 (86.9 KB).

  Declines anything that is not Apple artwork — the featured release is served
  from Cloudinary — and returns `undefined` so React omits the attribute rather
  than emitting an empty one the browser would treat as a real candidate.
*/
export const APPLE_COVER_WIDTHS = [220, 320, 480, 600];
export const APPLE_THUMB_WIDTHS = [96, 160];

export function artworkSrcSet(url, widths = APPLE_COVER_WIDTHS) {
  if (typeof url !== 'string' || !url.includes('mzstatic')) return undefined;
  return widths
    .map((w) => `${url.replace(/\/\d+x\d+bb\.jpg$/, `/${w}x${w}bb.jpg`)} ${w}w`)
    .join(', ');
}

function spotifySearch(title) {
  return `https://open.spotify.com/search/${encodeURIComponent(`${title} NBCFC Worship`)}`;
}

/** Local calendar day (YYYY-MM-DD) — album is live on and after this date. */
export function isWorshipReleaseLive(release, now = new Date()) {
  if (!release?.releaseDate) {
    return release?.status !== 'upcoming';
  }
  const [year, month, day] = release.releaseDate.split('-').map(Number);
  const launch = new Date(year, month - 1, day);
  launch.setHours(0, 0, 0, 0);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return today >= launch;
}

/** Featured new release — shown on /worship above the catalog grid. */
export const WORSHIP_FEATURED_RELEASE = {
  title: 'Roots',
  artist: 'NBCFC Worship',
  status: 'upcoming',
  releaseDate: '2026-06-07',
  releaseDateLabel: '7 June 2026',
  appleCollectionId: '6772036549',
  tagline:
    'Our next album arrives soon. Save the date — full streaming on Spotify and Apple Music from launch day.',
  taglineLive:
    'The album is out now — stream every track on Spotify and Apple Music.',
  coverUrl:
    'https://res.cloudinary.com/dzqygyvhx/image/upload/v1780401981/ROOTS_ALBUM_DESIGN_zvfago.jpg',
  spotify: spotifySearch('Roots NBCFC Worship'),
  apple: 'https://music.apple.com/za/album/roots-live/6772036549',
  lyrics:
    'Roots — NBCFC Worship\nA new collection of songs — stream the full album on Spotify and Apple Music.',
  chordHz: [196.0, 246.94, 293.66, 392.0],
};

/** Catalog id for Roots — prepended when `WORSHIP_FEATURED_RELEASE` is live. */
export const WORSHIP_ROOTS_CATALOG_ID = 9;

function featuredReleaseToCatalogEntry(featured) {
  const year = featured.releaseDate?.slice(0, 4) || '2026';
  return {
    id: WORSHIP_ROOTS_CATALOG_ID,
    title: featured.title,
    artist: featured.artist,
    itemType: 'album',
    category: 'Album',
    year,
    appleCollectionId: featured.appleCollectionId,
    coverUrl: featured.coverUrl,
    spotify: featured.spotify,
    apple: featured.apple,
    lyrics: featured.lyrics,
    chordHz: featured.chordHz,
  };
}

/** Base catalog plus Roots (newest first) from launch day onward. */
export function getWorshipCatalog(now = new Date()) {
  const base = WORSHIP_CATALOG.filter((item) => item.id !== WORSHIP_ROOTS_CATALOG_ID);
  if (!isWorshipReleaseLive(WORSHIP_FEATURED_RELEASE, now)) {
    return base;
  }
  return [featuredReleaseToCatalogEntry(WORSHIP_FEATURED_RELEASE), ...base];
}

export const WORSHIP_CATALOG = [
  {
    id: 1,
    title: 'Everlasting God (Live)',
    artist: 'NBCFC Worship',
    itemType: 'album',
    category: 'Album',
    year: '2025',
    appleCollectionId: '1802566814',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/95/29/08/95290859-89f8-48bf-81ee-a7fbe0210474/859702001330_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      'Everlasting God, You never change\nYesterday, today, and forevermore the same\nYou reign on high, our voices rise\nForever glorified, Holy, Holy!',
    spotify: 'https://open.spotify.com/album/4ZTIcLBALRwBzLDTyVavSc',
    apple: 'https://music.apple.com/za/album/everlasting-god-live/1802566814',
    chordHz: [196.0, 246.94, 293.66, 392.0],
  },
  {
    id: 2,
    title: 'His Presence',
    artist: 'NBCFC Worship',
    itemType: 'album',
    category: 'Album',
    year: '2024',
    appleCollectionId: '1748728148',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/95/5d/73/955d7319-d474-19b7-ba29-b91a38090c17/859788849390_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      'In Your presence, there is fullness of joy\nAt Your right hand, pleasures forevermore\nHere we bow, holy moments now\nPour Your spirit down, we are Yours',
    spotify: spotifySearch('His Presence'),
    apple: 'https://music.apple.com/za/album/his-presence/1748728148',
    chordHz: [130.81, 164.81, 196.0, 261.63],
  },
  {
    id: 3,
    title: 'This Is That Revival, Vol. 2',
    artist: 'NBCFC Worship',
    itemType: 'album',
    category: 'Live',
    year: '2023',
    appleCollectionId: '1702146006',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7d/d1/7b/7dd17bcc-8a2c-31c8-8cff-0b26e8ce4448/859776908276_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      'This is that revival, poured out upon the land\nWe feel the fires burning, we move at Your command\nFrom Freeway Park, we raise our sound\nHis power is breaking every shackle down!',
    spotify: spotifySearch('This Is That Revival Vol 2'),
    apple: 'https://music.apple.com/za/album/this-is-that-revival-vol-2-live-from-freeway-park-south/1702146006',
    chordHz: [146.83, 185.0, 220.0, 293.66],
  },
  {
    id: 4,
    title: 'This Is That Revival',
    artist: 'NBCFC Worship',
    itemType: 'album',
    category: 'Live',
    year: '2023',
    appleCollectionId: '1689576973',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b8/3e/5e/b83e5ecb-be6e-681a-2b91-0eae9861cdbe/859773745201_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      'Awake O winds of heaven, blow upon this house\nPour Your spirit down, make Your power known\nSigns and wonders follow, miracles are here\nThis is that revival, there is no more fear!',
    spotify: spotifySearch('This Is That Revival'),
    apple: 'https://music.apple.com/za/album/this-is-that-revival-live-from-freeway-park-south-africa/1689576973',
    chordHz: [146.83, 185.0, 220.0, 293.66],
  },
  {
    id: 5,
    title: 'Yahweh Will Manifest Himself',
    artist: 'NBCFC Worship',
    itemType: 'single',
    category: 'Single',
    year: '2023',
    appleCollectionId: '1687301478',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/1a/e4/81/1ae48106-c3b7-6941-1fca-be52341f9f74/859770751120_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      'Yahweh will manifest Himself\nYahweh will show His glory here\nWe stand in awe, we speak His name\nYahweh, Yahweh, forever You reign!',
    spotify: spotifySearch('Yahweh Will Manifest Himself'),
    apple: 'https://music.apple.com/za/album/yahweh-will-manifest-himself-single/1687301478',
    chordHz: [110.0, 130.81, 164.81, 220.0],
  },
  {
    id: 6,
    title: 'Face to Face',
    artist: 'NBCFC Worship',
    itemType: 'single',
    category: 'Single',
    year: '2022',
    appleCollectionId: '1659585796',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/91/2b/13/912b1332-bfdb-e4fe-a8bf-733b883386cc/859768428027_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      'Face to face, with the King of Kings\nHumbled by the peace Your glory brings\nNo more shadows now, in Your love we bow\nBehold Your majesty, we sing',
    spotify: spotifySearch('Face to Face'),
    apple: 'https://music.apple.com/za/album/face-to-face-single/1659585796',
    chordHz: [164.81, 196.0, 246.94, 329.63],
  },
  {
    id: 7,
    title: 'Revival Fire Fall',
    artist: 'NBCFC Worship',
    itemType: 'single',
    category: 'Single',
    year: '2022',
    appleCollectionId: '1655131454',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/75/db/0b/75db0ba5-d889-b470-2fe7-ed87c938d76b/859767796721_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      'Revival fire fall, consume our hearts today\nWith holy fire, sweep our sins away\nWe are Your altar, Lord make us clean\nLet Your glory fall, the greatest we have seen',
    spotify: spotifySearch('Revival Fire Fall'),
    apple: 'https://music.apple.com/za/album/revival-fire-fall-single/1655131454',
    chordHz: [130.81, 155.56, 196.0, 261.63],
  },
  {
    id: 8,
    title: 'Let Heaven Come',
    artist: 'NBCFC Worship',
    itemType: 'ep',
    category: 'EP',
    year: '2024',
    appleCollectionId: '1735703447',
    coverUrl: artwork600(
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/79/17/94/79179474-a9f0-9cb7-75b3-da71b386d6cc/859785446622_cover.jpg/100x100bb.jpg'
    ),
    lyrics:
      '[Beautiful Instrumental Meditations]\nReflecting the peace, warmth, and sanctuary of His presence through sound.',
    spotify: spotifySearch('Let Heaven Come Instrumental'),
    apple: 'https://music.apple.com/za/album/let-heaven-come-instrumental-ep/1735703447',
    chordHz: [130.81, 164.81, 220.0, 329.63],
  },
];

export function artworkFromItunes(url) {
  if (!url) return '';
  return url.replace('100x100bb', '600x600bb').replace('100x100', '600x600');
}
