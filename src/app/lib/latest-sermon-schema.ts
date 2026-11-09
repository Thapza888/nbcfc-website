// Programmer by Thapza
/**
 * The VideoObject for /sermons.
 *
 * The date comes from the curated newest entry — never from the YouTube feed.
 * The feed has already been observed stamping a 2026-11-08 stream as
 * 2026-10-15T10:06:42Z, which told Google the newest sermon was three weeks old.
 * DESIGN.md §12.1 / §12.7.
 */

import { getCuratedSermons, newestCuratedDate, youtubeIdFromUrl } from '../../lib/sermon-catalogue';
import type { VideoSchemaInput } from './structured-data';

export async function getLatestSermonVideoInput(): Promise<VideoSchemaInput | null> {
  const curated = getCuratedSermons();
  const newest = newestCuratedDate(curated);
  if (!newest) return null;

  const latest = curated.find((sermon) => sermon.date === newest);
  if (!latest) return null;

  const videoId = youtubeIdFromUrl(latest.videoUrl) || latest.id;
  if (!videoId) return null;

  return {
    title: latest.title,
    // Draft copy — flagged for owner approval (DESIGN.md §12.7).
    description: `${latest.title} — the latest message from NBCFC.`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    uploadDate: `${latest.date}T10:00:00+02:00`,
  };
}
