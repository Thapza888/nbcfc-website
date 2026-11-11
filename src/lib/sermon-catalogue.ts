// Programmer by Thapza
/**
 * Sermons catalogue — the single source of truth for /sermons.
 * Contract: DESIGN.md §12.1.
 *
 * The curated list in `src/data/sermons.js` is canonical and is the only input
 * to the route. A YouTube feed used to be prepended on mount; it was removed.
 * The channel feed carries the whole channel — Shorts, clips, midweek teaching
 * and podcast uploads mixed in with the Sunday services — and nothing in it
 * reliably separates them, so unvetted titles were rendering as sermons.
 *
 * The catalogue's dates are *publish* dates, not service dates, so a Sunday
 * service uploaded the next day is dated Monday. Do not filter by weekday: it
 * would delete real sermons.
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

/** Unique speakers, alphabetised. Items with no speaker are skipped. */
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
