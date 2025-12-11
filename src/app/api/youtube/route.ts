// Programmer by Thapza
// NBCFC YouTube API Route

import { NextRequest, NextResponse } from 'next/server';
import { youtubeService } from '../../../lib/youtube';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action') || 'latest';
    const maxResults = parseInt(searchParams.get('maxResults') || '10');
    const query = searchParams.get('query') || '';
    const videoId = searchParams.get('videoId') || '';

    let videos = [];

    switch (action) {
      case 'latest':
        videos = await youtubeService.getLatestVideos(maxResults);
        break;
      case 'search':
        if (!query) {
          return NextResponse.json(
            { error: 'Query parameter is required for search' },
            { status: 400 }
          );
        }
        videos = await youtubeService.searchVideos(query, maxResults);
        break;
      case 'video':
        if (!videoId) {
          return NextResponse.json(
            { error: 'videoId parameter is required' },
            { status: 400 }
          );
        }
        const video = await youtubeService.getVideoById(videoId);
        return NextResponse.json(video);
      default:
        return NextResponse.json(
          { error: 'Invalid action parameter' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      count: videos.length,
      videos
    });

  } catch (error) {
    console.error('YouTube API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch YouTube data' },
      { status: 500 }
    );
  }
}
