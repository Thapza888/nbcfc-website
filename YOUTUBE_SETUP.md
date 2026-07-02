# NBCFC YouTube Integration Setup Guide

// Programmer by Thapza

## 🎥 **YouTube API Integration Complete!**

### **What Was Added**

**1. YouTube API Service:**
- ✅ **Google APIs Client** - Official YouTube Data API v3
- ✅ **TypeScript Support** - Fully typed video data
- ✅ **Service Class** - Reusable YouTube operations
- ✅ **Error Handling** - Graceful fallbacks

**2. API Routes:**
- ✅ **YouTube API Route** - `/api/youtube` endpoint
- ✅ **Multiple Actions** - Latest videos, search, specific video
- ✅ **Query Parameters** - Flexible API usage

**3. React Components:**
- ✅ **YouTube Player** - Embedded video player
- ✅ **Video Card** - YouTube video display cards
- ✅ **Responsive Design** - Mobile-first approach

**4. Enhanced Sermons Page:**
- ✅ **YouTube Integration** - Latest videos from channel
- ✅ **Fallback System** - JSON data as backup
- ✅ **Loading States** - Professional loading indicators
- ✅ **Error Handling** - Graceful error messages

## 🚀 **Getting Started**

### **1. Get YouTube API Key**

**Step 1: Create Google Cloud Project**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable YouTube Data API v3

**Step 2: Create API Key**
1. Go to "Credentials" in Google Cloud Console
2. Click "Create Credentials" > "API Key"
3. Copy your API key

**Step 3: Configure Channel ID**
1. Go to your YouTube channel
2. Copy the channel ID from the URL
3. Format: `UCxxxxxxxxxxxxxxxxxxxxxx`

### **2. Update Environment Variables**

```bash
# Add to .env file
YOUTUBE_API_KEY="your-api-key-here"
YOUTUBE_CHANNEL_ID="UC_your_channel_id"
```

### **3. Test the Integration**

```bash
# Start development server
npm run dev

# Visit sermons page
http://localhost:3000/sermons
```

## 📊 **API Endpoints**

### **YouTube API Routes**

**Get Latest Videos:**
```bash
GET /api/youtube?action=latest&maxResults=10
```

**Search Videos:**
```bash
GET /api/youtube?action=search&query=sermon&maxResults=5
```

**Get Specific Video:**
```bash
GET /api/youtube?action=video&videoId=VIDEO_ID
```

### **Response Format**

```json
{
  "success": true,
  "count": 6,
  "videos": [
    {
      "id": "video_id",
      "title": "Sermon Title",
      "description": "Sermon description...",
      "thumbnail": "https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg",
      "publishedAt": "2024-01-15T10:00:00Z",
      "duration": "45:30",
      "viewCount": "1234",
      "channelTitle": "NBCFC",
      "videoUrl": "https://www.youtube.com/watch?v=VIDEO_ID"
    }
  ]
}
```

## 🎨 **Components Usage**

### **YouTube Player Component**

```tsx
import YouTubePlayer from '../components/YouTube/YouTubePlayer';

<YouTubePlayer
  videoId="VIDEO_ID"
  title="Sermon Title"
  thumbnail="thumbnail_url"
  autoplay={false}
/>
```

### **YouTube Video Card**

```tsx
import { YouTubeVideoCard } from '../components/YouTube/YouTubePlayer';

<YouTubeVideoCard
  video={videoData}
  onClick={(video) => console.log('Video clicked:', video)}
/>
```

## 🔧 **Features**

### **YouTube Service Methods**

```typescript
// Get latest videos
const videos = await youtubeService.getLatestVideos(10);

// Search videos
const searchResults = await youtubeService.searchVideos('sermon', 5);

// Get specific video
const video = await youtubeService.getVideoById('VIDEO_ID');
```

### **Sermons Page Features**

- ✅ **Latest Videos** - Automatically loads from YouTube
- ✅ **Loading States** - Professional loading indicators
- ✅ **Error Handling** - Graceful fallbacks
- ✅ **Responsive Design** - Works on all devices
- ✅ **Click to Play** - Opens videos in new tab
- ✅ **YouTube Link** - Direct link to channel

## 🎯 **Customization**

### **Styling**

The YouTube components use CSS classes that can be customized:

```css
.youtube-player { /* Main player container */ }
.youtube-video-card { /* Video card styling */ }
.sermons__youtube-section { /* Sermons page YouTube section */ }
```

### **API Configuration**

Modify the YouTube service for different behaviors:

```typescript
// Change default parameters
const videos = await youtubeService.getLatestVideos(20); // More videos
const searchResults = await youtubeService.searchVideos('worship', 10); // Different search
```

## 🚀 **Production Deployment**

### **Environment Variables**

Make sure to set these in production:

```bash
YOUTUBE_API_KEY="your-production-api-key"
YOUTUBE_CHANNEL_ID="your-channel-id"
```

### **API Quotas**

YouTube API has quotas:
- **Free Tier**: 10,000 units per day
- **Each search**: 100 units
- **Each video list**: 1 unit

Monitor usage in Google Cloud Console.

## 🎉 **Benefits**

**For NBCFC:**
- ✅ **Professional Video Hosting** - YouTube's infrastructure
- ✅ **Automatic Optimization** - Mobile, desktop, TV
- ✅ **Analytics** - View counts, engagement metrics
- ✅ **SEO Benefits** - YouTube's search ranking
- ✅ **Cost Effective** - Free hosting and CDN
- ✅ **Easy Management** - Upload videos to YouTube

**For Visitors:**
- ✅ **Fast Loading** - YouTube's CDN
- ✅ **High Quality** - Adaptive streaming
- ✅ **Mobile Friendly** - Responsive player
- ✅ **Accessibility** - YouTube's accessibility features

Your NBCFC website now has **professional video integration** with YouTube! 🎉

// Programmer by Thapza
