// Programmer by Thapza
// YouTube channel RSS feed – no API key required
// Feed URL: https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID

export interface YouTubeVideoFromRSS {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  duration: string;
  viewCount: string;
  channelTitle: string;
  videoUrl: string;
}

/**
 * Get channel ID from env. User can find it once: open channel page → View Page Source → search "channel_id"
 * No API key needed for RSS.
 */
function getChannelId(): string | null {
  const raw = process.env.YOUTUBE_CHANNEL_ID || process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
  if (!raw || typeof raw !== 'string') return null;

  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Accept either a direct channel ID or any string containing one (URLs, pasted text, etc.).
  const directMatch = trimmed.match(/^(UC[\w-]{22})$/);
  if (directMatch) return directMatch[1];

  const embeddedMatch = trimmed.match(/(UC[\w-]{22})/);
  if (embeddedMatch) return embeddedMatch[1];

  // RSS requires a real UC... channel ID (not @handle).
  return null;
}

/**
 * Fetch latest videos from YouTube channel via public RSS feed. No API key required.
 * Only needs YOUTUBE_CHANNEL_ID in .env (get from channel page View Source → search "channel_id").
 */
export async function fetchYouTubeVideosFromRSS(maxResults: number = 12): Promise<YouTubeVideoFromRSS[]> {
  const channelId = getChannelId();
  if (!channelId) {
    console.warn('⚠️ YOUTUBE_CHANNEL_ID not set. Add it to .env to use RSS (no API key needed).');
    return [];
  }

  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  try {
    const res = await fetch(feedUrl, {
      next: { revalidate: 300 },
      headers: { 'User-Agent': 'NBCFC-Sermons/1.0' }
    });
    if (!res.ok) {
      console.warn('⚠️ YouTube RSS fetch failed:', res.status, res.statusText);
      return [];
    }
    const xml = await res.text();
    return parseRssFeed(xml, maxResults);
  } catch (err) {
    console.error('❌ YouTube RSS error:', err);
    return [];
  }
}

function parseRssFeed(xml: string, maxResults: number): YouTubeVideoFromRSS[] {
  const videos: YouTubeVideoFromRSS[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/gi;
  let match;
  let count = 0;
  while ((match = entryRegex.exec(xml)) !== null && count < maxResults) {
    const block = match[1];
    const videoId =
      block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/i)?.[1] ||
      block.match(/<id>[^:]*:video:([^<]+)<\/id>/i)?.[1] ||
      block.match(/youtube\.com\/watch\?v=([^"&<]+)/i)?.[1];
    const title =
      block.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
        ?.replace(/<!\[CDATA\[|\]\]>/g, '')
        .trim() || 'Sermon';
    const published = block.match(/<published>([^<]+)<\/published>/i)?.[1] || '';
    const author = block.match(/<name>([^<]+)<\/name>/i)?.[1] || 'NBCFC';
    if (!videoId) continue;
    count++;
    videos.push({
      id: videoId,
      title: title || 'Sermon',
      description: '',
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      publishedAt: published,
      duration: '',
      viewCount: '',
      channelTitle: author,
      videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
    });
  }
  return videos;
}
