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

  // Get latest videos from NBCFC channel
  async getLatestVideos(maxResults: number = 10): Promise<YouTubeVideo[]> {
    try {
      const response = await this.youtube.search.list({
        part: ['snippet'],
        channelId: process.env.YOUTUBE_CHANNEL_ID || '@NBCFConline',
        order: 'date',
        maxResults,
        type: ['video'],
      });

      const videoIds = response.data.items.map((item: any) => item.id.videoId).join(',');
      
      // Get detailed video information
      const videoDetails = await this.youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoIds,
      });

      return videoDetails.data.items.map((video: any) => ({
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.default?.url,
        publishedAt: video.snippet.publishedAt,
        duration: this.formatDuration(video.contentDetails.duration),
        viewCount: video.statistics.viewCount,
        channelTitle: video.snippet.channelTitle,
        videoUrl: `https://www.youtube.com/watch?v=${video.id}`,
      }));
    } catch (error) {
      console.error('Error fetching YouTube videos:', error);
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
        thumbnail: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.default?.url,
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
      const response = await this.youtube.search.list({
        part: ['snippet'],
        q: query,
        channelId: process.env.YOUTUBE_CHANNEL_ID || '@NBCFConline',
        order: 'relevance',
        maxResults,
        type: ['video'],
      });

      const videoIds = response.data.items.map((item: any) => item.id.videoId).join(',');
      
      const videoDetails = await this.youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoIds,
      });

      return videoDetails.data.items.map((video: any) => ({
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.default?.url,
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
