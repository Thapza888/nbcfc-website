import { sermons as fallbackSermons } from '../../data/sermons';
import { getLatestYouTubeVideo } from './youtube';
import type { VideoSchemaInput } from './structured-data';

function youtubeIdFromUrl(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return match?.[1] ?? null;
}

export async function getLatestSermonVideoInput(): Promise<VideoSchemaInput | null> {
  const latest = await getLatestYouTubeVideo();

  if (latest?.id) {
    return {
      title: latest.title,
      description: latest.description || `${latest.title} — latest sermon from NBCFC.`,
      thumbnailUrl: latest.thumbnail,
      embedUrl: latest.embedUrl,
      uploadDate: latest.publishedAt || undefined,
    };
  }

  const fallback = fallbackSermons[0];
  if (!fallback) return null;

  const videoId = fallback.videoUrl ? youtubeIdFromUrl(fallback.videoUrl) : null;
  if (!videoId) return null;

  return {
    title: fallback.title,
    description: fallback.description,
    thumbnailUrl: fallback.thumbnail,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    uploadDate: fallback.date ? `${fallback.date}T10:00:00+02:00` : undefined,
  };
}
