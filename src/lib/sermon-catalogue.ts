// Programmer by Thapza
/**
 * Sermons catalogue — the single source of truth for /sermons.
 * Contract: DESIGN.md §12.1.
 *
 * The curated list in `src/data/sermons.js` is canonical. A YouTube feed may
 * only *prepend* items that are (a) absent from the catalogue and (b) strictly
 * newer than the newest curated date. Nothing is ever replaced, re-dated or
 * dropped, and feed items are flagged `external` because their speaker is
 * unverified and their published date has already been observed wrong.
 */

import { sermons as curatedData } from '../data/sermons';

export type Sermon = {
  id: string;
  title: string;
  speaker: string;
  /** ISO calendar date, YYYY-MM-DD. */
  date: string;
  /** Empty for feed items — the feed carries no duration. */
  duration: string;
  videoUrl: string;
  /** True only for appended feed items; they link off-site and have no detail page. */
  external?: boolean;
};

export type FeedVideo = {
  id?: string | null;
  title?: string | null;
  publishedAt?: string | null;
  videoUrl?: string | null;
};

export type SermonFilters = {
  query: string;
  speaker: string;
  year: string;
};

export const PAGE_SIZE = 12;

const YOUTUBE_ID_PATTERN =
  /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function youtubeIdFromUrl(url?: string | null): string | null {
  if (!url) return null;
  const match = url.match(YOUTUBE_ID_PATTERN);
  return match ? match[1] : null;
}

/** The curated list, normalised and typed. File order is preserved. */
export function getCuratedSermons(): Sermon[] {
  return (curatedData as Sermon[])
    .filter((entry) => Boolean(entry?.id))
    .map((entry) => ({
      id: entry.id,
      title: entry.title,
      speaker: entry.speaker || '',
      date: entry.date,
      duration: entry.duration || '',
      videoUrl: entry.videoUrl || `https://www.youtube.com/watch?v=${entry.id}`,
    }));
}

/** Newest curated date, or null when the catalogue is empty. */
export function newestCuratedDate(base: Sermon[] = getCuratedSermons()): string | null {
  return base.reduce<string | null>((newest, sermon) => {
    if (!ISO_DATE.test(sermon.date)) return newest;
    return newest === null || sermon.date > newest ? sermon.date : newest;
  }, null);
}

/**
 * Prepend-only merge. The base array is never filtered, sorted or mutated.
 * Returns a new array so React state updates stay predictable.
 */
export function mergeFeed(base: Sermon[], feed: FeedVideo[]): Sermon[] {
  if (!Array.isArray(feed) || feed.length === 0) return [...base];

  const newest = newestCuratedDate(base);
  const known = new Set(base.map((sermon) => sermon.id));
  const additions: Sermon[] = [];

  for (const video of feed) {
    const id = (video?.id && String(video.id)) || youtubeIdFromUrl(video?.videoUrl);
    if (!id || known.has(id)) continue;

    const published = String(video?.publishedAt || '').slice(0, 10);
    if (!ISO_DATE.test(published)) continue;
    if (newest !== null && published <= newest) continue;

    const title = String(video?.title || '').trim();
    if (!title) continue;

    additions.push({
      id,
      title,
      speaker: '',
      date: published,
      duration: '',
      videoUrl: `https://www.youtube.com/watch?v=${id}`,
      external: true,
    });
    known.add(id);
  }

  additions.sort((a, b) => b.date.localeCompare(a.date));
  return [...additions, ...base];
}

/** Unique speakers, alphabetised. Feed items carry no speaker and are skipped. */
export function speakersOf(list: Sermon[]): string[] {
  const unique = new Set<string>();
  for (const sermon of list) {
    if (sermon.speaker) unique.add(sermon.speaker);
  }
  return [...unique].sort((a, b) => a.localeCompare(b));
}

/** Unique years, newest first. */
export function yearsOf(list: Sermon[]): string[] {
  const unique = new Set<string>();
  for (const sermon of list) {
    const year = sermon.date?.slice(0, 4);
    if (year && /^\d{4}$/.test(year)) unique.add(year);
  }
  return [...unique].sort((a, b) => b.localeCompare(a));
}

export function filterSermons(list: Sermon[], filters: SermonFilters): Sermon[] {
  const query = filters.query.trim().toLowerCase();
  return list.filter((sermon) => {
    if (filters.speaker && sermon.speaker !== filters.speaker) return false;
    if (filters.year && !sermon.date.startsWith(filters.year)) return false;
    if (!query) return true;
    return (
      sermon.title.toLowerCase().includes(query) ||
      sermon.speaker.toLowerCase().includes(query)
    );
  });
}

/** Deterministic date label. Parsed as UTC so the calendar day never shifts by timezone. */
export function formatSermonDate(date: string): string {
  const [year, month, day] = (date || '').split('-').map(Number);
  if (!year || !month || !day) return date || '';
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Display title without a duplicated speaker suffix.
 * "Faith | Pastor X" + speaker "Pastor X" → "Faith".
 * Only the final ` | ` segment is removed, so multi-pipe titles keep their middle.
 */
export function displayTitle(title: string, speaker: string): string {
  if (!speaker) return title;
  const suffix = ` | ${speaker}`;
  if (!title.endsWith(suffix)) return title;
  const stripped = title.slice(0, -suffix.length).trim();
  return stripped || title;
}
