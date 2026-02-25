// Programmer by Thapza
// NBCFC YouTube – API when key set, else RSS (no API key required)

import { NextRequest, NextResponse } from 'next/server';
import { youtubeService } from '../../../lib/youtube';
import { fetchYouTubeVideosFromRSS } from '../../../lib/youtube-rss';

function hasApiKey(): boolean {
  const key = process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  return !!key && key.length >= 30 && key.startsWith('AIza');
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action') || 'latest';
    const maxResults = Math.min(parseInt(searchParams.get('maxResults') || '10', 10) || 10, 50);
    const query = (searchParams.get('query') || '').trim();
    const videoId = searchParams.get('videoId') || '';

    let videos: any[] = [];

    if (action === 'live') {
      if (hasApiKey()) {
        const isLive = await youtubeService.hasLiveStream();
        return NextResponse.json({ isLive });
      }
      return NextResponse.json({ isLive: false });
    }

    if (action === 'video') {
      if (!videoId) {
        return NextResponse.json({ error: 'videoId parameter is required' }, { status: 400 });
      }
      if (hasApiKey()) {
        const video = await youtubeService.getVideoById(videoId);
        return NextResponse.json(video);
      }
      return NextResponse.json({ error: 'Single video requires YOUTUBE_API_KEY' }, { status: 400 });
    }

    if (action === 'search') {
      if (!query) {
        return NextResponse.json({ error: 'Query parameter is required for search' }, { status: 400 });
      }
      if (hasApiKey()) {
        videos = await youtubeService.searchVideos(query, maxResults);
      }
    } else if (action === 'latest') {
      if (hasApiKey()) {
        videos = await youtubeService.getLatestVideos(maxResults);
      }
      if (videos.length === 0) {
        videos = await fetchYouTubeVideosFromRSS(maxResults);
        if (videos.length > 0) {
          console.log(`📺 YouTube RSS: ${videos.length} videos (no API key)`);
        }
      }
    } else {
      return NextResponse.json({ error: 'Invalid action parameter' }, { status: 400 });
    }

    return NextResponse.json({
      success: videos.length > 0,
      count: videos.length,
      videos,
      message: videos.length === 0
        ? 'No videos. Add YOUTUBE_CHANNEL_ID to .env for RSS (no API key), or YOUTUBE_API_KEY for search.'
        : undefined
    });
  } catch (error: any) {
    console.error('❌ YouTube error:', error?.message || error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch YouTube data', videos: [] },
      { status: 500 }
    );
  }
}
