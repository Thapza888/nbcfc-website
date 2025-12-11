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

    // Log the response for debugging
    console.log(`📊 YouTube API Response: ${videos.length} videos found`);
    if (videos.length === 0) {
      console.warn('⚠️ No videos returned from YouTube API');
      console.warn('   This could mean:');
      console.warn('   1. Channel has no public videos');
      console.warn('   2. Channel ID is incorrect');
      console.warn('   3. API key has insufficient permissions');
      console.warn('   4. Search query found no matches');
    }
    
    return NextResponse.json({
      success: videos.length > 0, // Only true if we have videos
      count: videos.length,
      videos,
      message: videos.length === 0 ? 'No videos found. Check channel ID and API key permissions.' : undefined
    });

  } catch (error: any) {
    console.error('❌ YouTube API error:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      errors: error.errors
    });
    
    // Return more detailed error information
    return NextResponse.json(
      { 
        success: false,
        error: error.message || 'Failed to fetch YouTube data',
        details: error.errors || error.code,
        videos: []
      },
      { status: 500 }
    );
  }
}
