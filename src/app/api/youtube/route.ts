// Programmer by Thapza
// NBCFC YouTube – API when key set, else RSS (no API key required)

import { NextRequest, NextResponse } from 'next/server';
import { fetchYouTubeVideosFromRSS } from '../../../lib/youtube-rss';
import type { YouTubeVideo } from '../../../lib/youtube';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function hasApiKey(): boolean {
  const key = process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  return !!key && key.length >= 30 && key.startsWith('AIza');
}

async function getYoutubeService() {
  const { youtubeService } = await import('../../../lib/youtube');
  return youtubeService;
}

const noStoreHeaders = {
  'Cache-Control': 'no-store, max-age=0, must-revalidate',
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action') || 'latest';
    const maxResults = Math.min(parseInt(searchParams.get('maxResults') || '10', 10) || 10, 50);
    const query = (searchParams.get('query') || '').trim();
    const source = (searchParams.get('source') || '').trim().toLowerCase();
    const videoId = searchParams.get('videoId') || '';

    // Both sources return this exact shape: the YouTube service and
    // fetchYouTubeVideosFromRSS agree field for field.
    let videos: YouTubeVideo[] = [];

    if (action === 'live') {
      if (hasApiKey()) {
        const youtubeService = await getYoutubeService();
        const isLive = await youtubeService.hasLiveStream();
        return NextResponse.json({ isLive }, { headers: noStoreHeaders });
      }
      return NextResponse.json({ isLive: false }, { headers: noStoreHeaders });
    }

    if (action === 'video') {
      if (!videoId) {
        return NextResponse.json(
          { error: 'videoId parameter is required' },
          { status: 400, headers: noStoreHeaders },
        );
      }
      if (hasApiKey()) {
        const youtubeService = await getYoutubeService();
        const video = await youtubeService.getVideoById(videoId);
        return NextResponse.json(video, { headers: noStoreHeaders });
      }
      return NextResponse.json(
        { error: 'Single video requires YOUTUBE_API_KEY' },
        { status: 400, headers: noStoreHeaders },
      );
    }

    if (action === 'search') {
      if (!query) {
        return NextResponse.json(
          { error: 'Query parameter is required for search' },
          { status: 400, headers: noStoreHeaders },
        );
      }
      if (hasApiKey()) {
        const youtubeService = await getYoutubeService();
        videos = await youtubeService.searchVideos(query, maxResults);
      }
    } else if (action === 'latest') {
      if (hasApiKey() && source !== 'rss') {
        const youtubeService = await getYoutubeService();
        videos = await youtubeService.getLatestVideos(maxResults);
      }
      if (videos.length === 0) {
        videos = await fetchYouTubeVideosFromRSS(maxResults);
        if (videos.length > 0) {
          console.log(`📺 YouTube RSS: ${videos.length} videos (no API key)`);
        }
      }
    } else {
      return NextResponse.json(
        { error: 'Invalid action parameter' },
        { status: 400, headers: noStoreHeaders },
      );
    }

    if (query) {
      const normalizedQuery = query.toLowerCase();
      videos = videos.filter((video) =>
        (video?.title || '').toLowerCase().includes(normalizedQuery),
      );
    }

    return NextResponse.json(
      {
        success: videos.length > 0,
        count: videos.length,
        videos,
        message:
          videos.length === 0
            ? 'No videos. Add YOUTUBE_CHANNEL_ID to .env for RSS (no API key), or YOUTUBE_API_KEY for search.'
            : undefined,
      },
      { headers: noStoreHeaders },
    );
  } catch (error) {
    const message =
      error instanceof Error && error.message
        ? error.message
        : 'Failed to fetch YouTube data';
    console.error('❌ YouTube error:', message);
    return NextResponse.json(
      { success: false, error: message, videos: [] },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
