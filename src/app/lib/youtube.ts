// Server-side YouTube channel RSS — no API key required

const NBCFC_CHANNEL_ID_FALLBACK = 'UCWMIZOZAbP9TXTzi4BIEjlg';

export interface YouTubeLatestVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  videoUrl: string;
  embedUrl: string;
}

function getChannelId(): string | null {
  const raw = process.env.YOUTUBE_CHANNEL_ID || process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
  if (!raw || typeof raw !== 'string') return NBCFC_CHANNEL_ID_FALLBACK;

  const trimmed = raw.trim();
  if (!trimmed) return NBCFC_CHANNEL_ID_FALLBACK;

  const directMatch = trimmed.match(/^(UC[\w-]{22})$/);
  if (directMatch) return directMatch[1];

  const embeddedMatch = trimmed.match(/(UC[\w-]{22})/);
  if (embeddedMatch) return embeddedMatch[1];

  return NBCFC_CHANNEL_ID_FALLBACK;
}

function decodeXmlText(value: string): string {
  return value
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function parseRssFeed(xml: string, maxResults: number): YouTubeLatestVideo[] {
  const videos: YouTubeLatestVideo[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/gi;
  let match;
  let count = 0;

  while ((match = entryRegex.exec(xml)) !== null && count < maxResults) {
    const block = match[1];
    const videoId =
      block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/i)?.[1] ||
      block.match(/<id>[^:]*:video:([^<]+)<\/id>/i)?.[1] ||
      block.match(/youtube\.com\/watch\?v=([^"&<]+)/i)?.[1];

    if (!videoId) continue;

    const titleRaw = block.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? 'Sermon';
    const title = decodeXmlText(titleRaw) || 'Sermon';
    const published = block.match(/<published>([^<]+)<\/published>/i)?.[1] || '';

    const descriptionRaw =
      block.match(/<media:description[^>]*>([\s\S]*?)<\/media:description>/i)?.[1] ||
      block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i)?.[1] ||
      '';
    const description = decodeXmlText(descriptionRaw);

    count++;
    videos.push({
      id: videoId,
      title,
      description,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      publishedAt: published,
      videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
    });
  }

  return videos;
}

const LATEST_SERMON_KEYWORD = 'Sunday Celebration | NBCFC';
const SERMON_EXCLUDE_PATTERNS = ['#', 'worship', 'experience easter', 'trailer', 'teaser', 'announcement'];

function matchesLegacyKeyword(title: string): boolean {
  return title.toLowerCase().includes(LATEST_SERMON_KEYWORD.toLowerCase());
}

function isLikelySermonTitle(title: string): boolean {
  const normalizedTitle = (title || '').toLowerCase();
  if (!normalizedTitle) return false;
  if (SERMON_EXCLUDE_PATTERNS.some((pattern) => normalizedTitle.includes(pattern))) return false;

  return (
    normalizedTitle.includes('pastor') ||
    normalizedTitle.includes('apostle') ||
    normalizedTitle.includes(' ps ') ||
    normalizedTitle.startsWith('ps ') ||
    normalizedTitle.includes('|')
  );
}

function pickLatestSermon(videos: YouTubeLatestVideo[]): YouTubeLatestVideo | null {
  if (!videos.length) return null;

  const exactMatch = videos.find((video) => matchesLegacyKeyword(video.title));
  if (exactMatch) return exactMatch;

  const sermonLike = videos.find((video) => isLikelySermonTitle(video.title));
  if (sermonLike) return sermonLike;

  return videos[0] ?? null;
}

export async function fetchLatestYouTubeVideos(
  maxResults: number = 12,
): Promise<YouTubeLatestVideo[]> {
  const channelId = getChannelId();
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

  const res = await fetch(feedUrl, {
    next: { revalidate: 300 },
    headers: { 'User-Agent': 'NBCFC-Sermons/1.0' },
  });

  if (!res.ok) {
    throw new Error(`YouTube RSS fetch failed: ${res.status} ${res.statusText}`);
  }

  const xml = await res.text();
  return parseRssFeed(xml, maxResults);
}

/** Latest sermon-like upload from the NBCFC YouTube channel RSS feed. */
export async function getLatestYouTubeVideo(): Promise<YouTubeLatestVideo | null> {
  try {
    const videos = await fetchLatestYouTubeVideos(24);
    return pickLatestSermon(videos);
  } catch (err) {
    console.error('getLatestYouTubeVideo:', err);
    return null;
  }
}
