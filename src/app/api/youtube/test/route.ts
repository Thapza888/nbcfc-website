// Programmer by Thapza
// YouTube API Diagnostic Route

import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  const { youtubeService } = await import('../../../../lib/youtube');
  const diagnostics: { timestamp: string; checks: Record<string, unknown> } = {
    timestamp: new Date().toISOString(),
    checks: {}
  };

  // Check 1: API Key
  const apiKey = process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  diagnostics.checks.apiKey = {
    exists: !!apiKey,
    length: apiKey ? apiKey.length : 0,
    startsWith: apiKey && apiKey.length > 10 ? apiKey.substring(0, 10) + '...' : (apiKey || 'N/A'),
    isValid: apiKey ? (apiKey.length > 30 && apiKey.startsWith('AIza')) : false,
    issue: !apiKey ? 'API key not found' : (apiKey.length < 30 ? 'API key too short (should be ~39 characters)' : (!apiKey.startsWith('AIza') ? 'API key format incorrect (should start with AIza)' : 'OK'))
  };

  // Check 2: Channel ID
  const channelId = process.env.YOUTUBE_CHANNEL_ID || process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
  diagnostics.checks.channelId = {
    exists: !!channelId,
    value: channelId || 'Not configured'
  };

  // Check 3: Try to fetch videos
  try {
    const videos = await youtubeService.getLatestVideos(3);
    diagnostics.checks.videoFetch = {
      success: true,
      count: videos.length,
      videos: videos.map(v => ({
        id: v.id,
        title: v.title.substring(0, 50),
        thumbnail: v.thumbnail?.substring(0, 50) + '...',
        hasThumbnail: !!v.thumbnail
      }))
    };
  } catch (error) {
    // Google API errors carry code/errors alongside message; a plain Error does not.
    const apiError = error as { message?: string; code?: unknown; errors?: unknown };
    diagnostics.checks.videoFetch = {
      success: false,
      error: apiError.message,
      code: apiError.code,
      details: apiError.errors
    };
  }

  return NextResponse.json(diagnostics, { status: 200 });
}

