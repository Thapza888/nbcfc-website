// Programmer by Thapza
// NBCFC YouTube – API when key set, else RSS (no API key required)

import { NextRequest, NextResponse } from 'next/server';
import { youtubeService } from '../../../lib/youtube';
import { fetchYouTubeVideosFromRSS } from '../../../lib/youtube-rss';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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
    const source = (searchParams.get('source') || '').trim().toLowerCase();
    const videoId = searchParams.get('videoId') || '';

    let videos: any[] = [];

    if (action === 'live') {
      if (hasApiKey()) {
        const isLive = await youtubeService.hasLiveStream();
        return NextResponse.json({ isLive }, {
          headers: {
            'Cache-Control': 'no-store, max-age=0, must-revalidate',
          },
        });
      }
      return NextResponse.json({ isLive: false }, {
        headers: {
          'Cache-Control': 'no-store, max-age=0, must-revalidate',
        },
      });
    }

    if (action === 'video') {
      if (!videoId) {
        return NextResponse.json(
          { error: 'videoId parameter is required' },
          {
            status: 400,
            headers: {
              'Cache-Control': 'no-store, max-age=0, must-revalidate',
            },
          }
        );
      }
      if (hasApiKey()) {
        const video = await youtubeService.getVideoById(videoId);
        return NextResponse.json(video, {
          headers: {
            'Cache-Control': 'no-store, max-age=0, must-revalidate',
          },
        });
      }
      return NextResponse.json(
        { error: 'Single video requires YOUTUBE_API_KEY' },
        {
          status: 400,
          headers: {
            'Cache-Control': 'no-store, max-age=0, must-revalidate',
          },
        }
      );
    }

    if (action === 'search') {
      if (!query) {
        return NextResponse.json(
          { error: 'Query parameter is required for search' },
          {
            status: 400,
            headers: {
              'Cache-Control': 'no-store, max-age=0, must-revalidate',
            },
          }
        );
      }
      if (hasApiKey()) {
        videos = await youtubeService.searchVideos(query, maxResults);
      }
    } else if (action === 'latest') {
      if (hasApiKey() && source !== 'rss') {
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
        {
          status: 400,
          headers: {
            'Cache-Control': 'no-store, max-age=0, must-revalidate',
          },
        }
      );
    }

    if (query) {
      const normalizedQuery = query.toLowerCase();
      videos = videos.filter((video) => (video?.title || '').toLowerCase().includes(normalizedQuery));
    }

    return NextResponse.json(
      {
        success: videos.length > 0,
        count: videos.length,
        videos,
        message: videos.length === 0
          ? 'No videos. Add YOUTUBE_CHANNEL_ID to .env for RSS (no API key), or YOUTUBE_API_KEY for search.'
          : undefined,
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0, must-revalidate',
        },
      }
    );
  } catch (error: any) {
    console.error('❌ YouTube error:', error?.message || error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch YouTube data', videos: [] },
      {
        status: 500,
        headers: {
          'Cache-Control': 'no-store, max-age=0, must-revalidate',
        },
      }
    );
  }
}
