// Programmer by Thapza
// NBCFC YouTube API Service (googleapis loaded on first API call only)

export interface YouTubeVideo {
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

export class YouTubeService {
  private youtube: any = null;

  constructor() {
    const apiKey = process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

    if (!apiKey) {
      console.warn('⚠️ YouTube API key not found. YouTube integration will not work.');
      console.warn('💡 Add YOUTUBE_API_KEY to your .env.local file');
    } else if (apiKey.length < 30 || !apiKey.startsWith('AIza')) {
      console.warn('⚠️ YouTube API key appears invalid.');
      console.warn(`   Length: ${apiKey.length} (expected ~39)`);
      console.warn(`   Format: Should start with "AIza"`);
      console.warn('💡 Get a valid API key from Google Cloud Console');
    }
  }

  private async getClient(): Promise<any | null> {
    if (this.youtube) return this.youtube;

    const apiKey = process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
    if (!apiKey || apiKey.length < 30 || !apiKey.startsWith('AIza')) {
      return null;
    }

    const { google } = await import('googleapis');
    this.youtube = google.youtube({
      version: 'v3',
      auth: apiKey,
    });
    return this.youtube;
  }

  // Resolve channel handle to channel ID
  private async resolveChannelId(handle: string): Promise<string | null> {
    try {
      const youtube = await this.getClient();
      if (!youtube) return null;

      // Remove @ if present
      const cleanHandle = handle.replace('@', '');
      
      // Try to get channel by handle
      const response = await youtube.search.list({
        part: ['snippet'],
        q: cleanHandle,
        type: ['channel'],
        maxResults: 1,
      });

      if (response.data.items && response.data.items.length > 0) {
        return response.data.items[0].id.channelId;
      }
      
      return null;
    } catch (error) {
      console.error('Error resolving channel ID:', error);
      return null;
    }
  }

  // Get channel ID from handle using channels.list
  private async getChannelIdFromHandle(handle: string): Promise<string | null> {
    try {
      const youtube = await this.getClient();
      if (!youtube) return null;

      const cleanHandle = handle.replace('@', '');
      
      // Use channels.list with forUsername (deprecated but might work) or search
      const response = await youtube.channels.list({
        part: ['id'],
        forUsername: cleanHandle,
        maxResults: 1,
      });

      if (response.data.items && response.data.items.length > 0) {
        return response.data.items[0].id;
      }
      
      // Fallback: try search
      const searchResponse = await youtube.search.list({
        part: ['snippet'],
        q: cleanHandle,
        type: ['channel'],
        maxResults: 1,
      });

      if (searchResponse.data.items && searchResponse.data.items.length > 0) {
        return searchResponse.data.items[0].id.channelId;
      }
      
      return null;
    } catch (error) {
      console.error('Error resolving channel ID:', error);
      return null;
    }
  }

  // Get latest videos from NBCFC channel
  async getLatestVideos(maxResults: number = 10): Promise<YouTubeVideo[]> {
    try {
      const youtube = await this.getClient();
      if (!youtube) {
        return [];
      }

      // Check if API key is available and valid
      const apiKey = process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
      if (!apiKey) {
        console.error('❌ YouTube API key not configured');
        console.error('💡 Add YOUTUBE_API_KEY to your .env.local file');
        return [];
      }
      
      if (apiKey.length < 30 || !apiKey.startsWith('AIza')) {
        console.error('❌ YouTube API key appears invalid');
        console.error(`   Current length: ${apiKey.length} (expected ~39 characters)`);
        console.error(`   Current value: ${apiKey.substring(0, Math.min(10, apiKey.length))}...`);
        console.error('💡 Get a valid API key from: https://console.cloud.google.com/');
        console.error('💡 YouTube API keys should start with "AIza" and be ~39 characters long');
        return [];
      }

      let channelId = process.env.YOUTUBE_CHANNEL_ID || process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
      
      // If no channel ID provided, try to resolve from handle
      if (!channelId) {
        console.log('🔍 Resolving channel ID from handle @NBCFConline...');
        const resolvedId = await this.getChannelIdFromHandle('@NBCFConline');
        if (resolvedId) {
          channelId = resolvedId;
          console.log(`✅ Resolved channel ID: ${channelId}`);
        } else {
          console.warn('⚠️ Could not resolve channel ID, using search fallback');
        }
      }
      
      // Build search parameters
      const searchParams: any = {
        part: ['snippet'],
        order: 'date',
        maxResults,
        type: ['video'],
      };
      
      if (channelId && !channelId.startsWith('@')) {
        // Use channelId if we have it (not a handle)
        searchParams.channelId = channelId;
        console.log(`📺 Fetching videos from channel ID: ${channelId}`);
      } else {
        // Fallback: search for NBCFC videos
        searchParams.q = 'NBCFC sermon';
        console.log('🔍 Searching for videos with query: NBCFC sermon');
      }
      
      const response = await youtube.search.list(searchParams);
      
      console.log(`📡 YouTube API Search Response:`, {
        itemsFound: response.data.items?.length || 0,
        channelId: channelId,
        searchQuery: searchParams.q || 'N/A',
        pageInfo: response.data.pageInfo,
        totalResults: response.data.pageInfo?.totalResults || 0
      });
      
      // Log first few items for debugging
      if (response.data.items && response.data.items.length > 0) {
        console.log('📹 Sample video items:', response.data.items.slice(0, 3).map((item: any) => ({
          videoId: item.id?.videoId,
          title: item.snippet?.title?.substring(0, 50),
          channelId: item.snippet?.channelId
        })));
      }
      
      if (!response.data.items || response.data.items.length === 0) {
        console.warn('⚠️ No videos found in search results');
        console.warn('   Possible reasons:');
        console.warn('   1. Channel has no public videos');
        console.warn('   2. Channel ID might be incorrect');
        console.warn('   3. Videos might be private/unlisted');
        console.warn('   4. Search query might not match any videos');
        return [];
      }
      
      console.log(`📹 Found ${response.data.items.length} videos`);

      const videoIds = response.data.items.map((item: any) => item.id.videoId).filter(Boolean);
      
      if (videoIds.length === 0) {
        console.warn('⚠️ No valid video IDs extracted from search results');
        return [];
      }
      
      console.log(`🔍 Fetching details for ${videoIds.length} videos...`);
      
      // Get detailed video information
      const videoDetails = await youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoIds.join(','),
      });
      
      if (!videoDetails.data.items || videoDetails.data.items.length === 0) {
        console.warn('⚠️ No video details returned from YouTube API');
        console.warn('   Video IDs requested:', videoIds);
        return [];
      }
      
      console.log(`✅ Retrieved details for ${videoDetails.data.items.length} videos`);

      const videos = videoDetails.data.items.map((video: any) => {
        // Always use actual YouTube thumbnail URLs
        // Priority: maxres > high > medium > default > constructed URL
        const thumbnail = video.snippet.thumbnails.maxres?.url || 
                         video.snippet.thumbnails.high?.url || 
                         video.snippet.thumbnails.medium?.url || 
                         video.snippet.thumbnails.default?.url ||
                         `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
        
        return {
          id: video.id,
          title: video.snippet.title,
          description: video.snippet.description,
          thumbnail: thumbnail, // Always YouTube thumbnail
          publishedAt: video.snippet.publishedAt,
          duration: this.formatDuration(video.contentDetails.duration),
          viewCount: video.statistics.viewCount,
          channelTitle: video.snippet.channelTitle,
          videoUrl: `https://www.youtube.com/watch?v=${video.id}`,
        };
      });
      
      console.log(`✅ Successfully fetched ${videos.length} videos from NBCFC YouTube channel`);
      return videos;
    } catch (error) {
      console.error('❌ Error fetching YouTube videos:', error);
      return [];
    }
  }

  // Get specific video by ID
  async getVideoById(videoId: string): Promise<YouTubeVideo | null> {
    try {
      const youtube = await this.getClient();
      if (!youtube) return null;

      const response = await youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoId,
      });

      if (response.data.items.length === 0) {
        return null;
      }

      const video = response.data.items[0];
      // Always use actual YouTube thumbnail URLs
      const thumbnail = video.snippet.thumbnails.maxres?.url || 
                       video.snippet.thumbnails.high?.url || 
                       video.snippet.thumbnails.medium?.url || 
                       video.snippet.thumbnails.default?.url ||
                       `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
      
      return {
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail: thumbnail, // Always YouTube thumbnail
        publishedAt: video.snippet.publishedAt,
        duration: this.formatDuration(video.contentDetails.duration),
        viewCount: video.statistics.viewCount,
        channelTitle: video.snippet.channelTitle,
        videoUrl: `https://www.youtube.com/watch?v=${video.id}`,
      };
    } catch (error) {
      console.error('Error fetching video:', error);
      return null;
    }
  }

  // Search videos by keyword
  async searchVideos(query: string, maxResults: number = 10): Promise<YouTubeVideo[]> {
    try {
      const youtube = await this.getClient();
      if (!youtube) return [];

      const channelIdentifier = process.env.YOUTUBE_CHANNEL_ID || '@NBCFConline';
      
      const searchParams: any = {
        part: ['snippet'],
        q: query,
        order: 'relevance',
        maxResults,
        type: ['video'],
      };
      
      // If it's a handle (starts with @), use forUsername, otherwise use channelId
      if (channelIdentifier.startsWith('@')) {
        searchParams.forUsername = channelIdentifier.substring(1);
      } else {
        searchParams.channelId = channelIdentifier;
      }
      
      const response = await youtube.search.list(searchParams);

      const videoIds = response.data.items.map((item: any) => item.id.videoId).join(',');
      
      const videoDetails = await youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoIds,
      });

      return videoDetails.data.items.map((video: any) => {
        // Always use actual YouTube thumbnail URLs
        // Priority: maxres > high > medium > default > constructed URL
        const thumbnail = video.snippet.thumbnails.maxres?.url || 
                         video.snippet.thumbnails.high?.url || 
                         video.snippet.thumbnails.medium?.url || 
                         video.snippet.thumbnails.default?.url ||
                         `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
        
        return {
          id: video.id,
          title: video.snippet.title,
          description: video.snippet.description,
          thumbnail: thumbnail, // Always use YouTube thumbnail
          publishedAt: video.snippet.publishedAt,
          duration: this.formatDuration(video.contentDetails.duration),
          viewCount: video.statistics.viewCount,
          channelTitle: video.snippet.channelTitle,
          videoUrl: `https://www.youtube.com/watch?v=${video.id}`,
        };
      });
    } catch (error) {
      console.error('Error searching videos:', error);
      return [];
    }
  }

  // Check if channel has an active live stream
  async hasLiveStream(): Promise<boolean> {
    try {
      const youtube = await this.getClient();
      if (!youtube) return false;

      let channelId = process.env.YOUTUBE_CHANNEL_ID || process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
      if (!channelId) {
        const resolvedId = await this.getChannelIdFromHandle('@NBCFConline');
        if (resolvedId) channelId = resolvedId;
      }
      if (!channelId || channelId.startsWith('@')) {
        return false;
      }

      const response = await youtube.search.list({
        part: ['snippet'],
        channelId,
        type: ['video'],
        eventType: 'live',
        maxResults: 1,
      });

      const hasLive = !!(response.data.items && response.data.items.length > 0);
      return hasLive;
    } catch (error) {
      console.error('Error checking live stream:', error);
      return false;
    }
  }

  // Format duration from ISO 8601 to readable format
  private formatDuration(duration: string): string {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!match) return '0:00';

    const hours = (parseInt(match[1]) || 0);
    const minutes = (parseInt(match[2]) || 0);
    const seconds = (parseInt(match[3]) || 0);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

// Create singleton instance
export const youtubeService = new YouTubeService();
