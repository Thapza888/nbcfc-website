// Programmer by Thapza
// NBCFC YouTube API Service

import { google } from 'googleapis';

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
  private youtube: any;

  constructor() {
    this.youtube = google.youtube({
      version: 'v3',
      auth: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
    });
  }

  // Resolve channel handle to channel ID
  private async resolveChannelId(handle: string): Promise<string | null> {
    try {
      // Remove @ if present
      const cleanHandle = handle.replace('@', '');
      
      // Try to get channel by handle
      const response = await this.youtube.search.list({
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

  // Get latest videos from NBCFC channel
  async getLatestVideos(maxResults: number = 10): Promise<YouTubeVideo[]> {
    try {
      let channelId = process.env.YOUTUBE_CHANNEL_ID || process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
      
      // If no channel ID provided, try to resolve from handle
      if (!channelId) {
        const resolvedId = await this.resolveChannelId('@NBCFConline');
        if (resolvedId) {
          channelId = resolvedId;
        }
      }
      
      // If still no channel ID, use search as fallback
      const searchParams: any = {
        part: ['snippet'],
        order: 'date',
        maxResults,
        type: ['video'],
      };
      
      if (channelId) {
        searchParams.channelId = channelId;
      } else {
        // Fallback: search for NBCFC videos
        searchParams.q = 'NBCFC sermon';
      }
      
      const response = await this.youtube.search.list(searchParams);

      const videoIds = response.data.items.map((item: any) => item.id.videoId).join(',');
      
      // Get detailed video information
      const videoDetails = await this.youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoIds,
      });

      const videos = videoDetails.data.items.map((video: any) => ({
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail: video.snippet.thumbnails.maxres?.url || 
                   video.snippet.thumbnails.high?.url || 
                   video.snippet.thumbnails.medium?.url || 
                   video.snippet.thumbnails.default?.url ||
                   `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
        publishedAt: video.snippet.publishedAt,
        duration: this.formatDuration(video.contentDetails.duration),
        viewCount: video.statistics.viewCount,
        channelTitle: video.snippet.channelTitle,
        videoUrl: `https://www.youtube.com/watch?v=${video.id}`,
      }));
      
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
      const response = await this.youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoId,
      });

      if (response.data.items.length === 0) {
        return null;
      }

      const video = response.data.items[0];
      return {
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail: video.snippet.thumbnails.maxres?.url || 
                   video.snippet.thumbnails.high?.url || 
                   video.snippet.thumbnails.medium?.url || 
                   video.snippet.thumbnails.default?.url ||
                   `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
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
      
      const response = await this.youtube.search.list(searchParams);

      const videoIds = response.data.items.map((item: any) => item.id.videoId).join(',');
      
      const videoDetails = await this.youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoIds,
      });

      return videoDetails.data.items.map((video: any) => ({
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail: video.snippet.thumbnails.maxres?.url || 
                   video.snippet.thumbnails.high?.url || 
                   video.snippet.thumbnails.medium?.url || 
                   video.snippet.thumbnails.default?.url ||
                   `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
        publishedAt: video.snippet.publishedAt,
        duration: this.formatDuration(video.contentDetails.duration),
        viewCount: video.statistics.viewCount,
        channelTitle: video.snippet.channelTitle,
        videoUrl: `https://www.youtube.com/watch?v=${video.id}`,
      }));
    } catch (error) {
      console.error('Error searching videos:', error);
      return [];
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
