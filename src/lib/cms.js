// Programmer by Thapza
// NBCFC CMS Functions with YouTube Integration

export async function fetchSermons() {
  try {
    const res = await fetch('/api/sermons.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('Network');
    const data = await res.json();
    return data.sermons ?? [];
  } catch (_) {
    const { sermons } = await import('../data/sermons');
    return sermons;
  }
}

export async function fetchEvents() {
  try {
    const res = await fetch('/api/events.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('Network');
    const data = await res.json();
    return data.events ?? [];
  } catch (_) {
    const { events } = await import('../data/events');
    return events;
  }
}

export async function fetchYouTubeVideos(options = {}) {
  try {
    const { maxResults = 6, action = 'latest', query = '' } = options;
    const useSearch = action === 'search' && typeof query === 'string' && query.trim() !== '';
    const url = useSearch
      ? `/api/youtube?action=search&maxResults=${maxResults}&query=${encodeURIComponent(query.trim())}`
      : `/api/youtube?action=latest&maxResults=${maxResults}`;
    console.log(`🌐 Fetching YouTube videos: action=${useSearch ? 'search' : 'latest'}, maxResults=${maxResults}${useSearch ? `, query=${query.trim()}` : ''}`);
    
    const res = await fetch(url, { 
      cache: 'no-cache' 
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      console.error('❌ YouTube API error response:', {
        status: res.status,
        statusText: res.statusText,
        error: data.error,
        details: data.details
      });
      throw new Error(data.error || 'YouTube API error');
    }
    
    console.log(`✅ YouTube API response: ${data.videos?.length || 0} videos`);
    
    return {
      success: data.success !== false, // Treat undefined as success
      videos: data.videos || [],
      count: data.count || 0,
      error: data.error
    };
  } catch (error) {
    console.error('❌ YouTube API Error:', error.message);
    console.error('Error stack:', error.stack);
    
    // Return fallback data with NBCFC logo
    const fallbackImage = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';
    
    const fallbackVideos = [
      {
        id: 'fallback-1',
        title: 'Welcome to NBCFC - Experience God\'s Love',
        description: 'Join us for powerful worship and teaching that will transform your life.',
        thumbnail: fallbackImage,
        duration: '45:30',
        publishedAt: '2025-01-26',
        videoUrl: 'https://www.youtube.com/@NBCFConline',
        channelTitle: 'NBCFC Online'
      },
      {
        id: 'fallback-2',
        title: 'Supernatural Power Series - Part 1',
        description: 'Discover the supernatural power available to every believer in Christ.',
        thumbnail: fallbackImage,
        duration: '42:15',
        publishedAt: '2025-01-19',
        videoUrl: 'https://www.youtube.com/@NBCFConline',
        channelTitle: 'NBCFC Online'
      },
      {
        id: 'fallback-3',
        title: 'Living in Freedom - Breaking Chains',
        description: 'Learn how to break free from bondage and live in the freedom Christ provides.',
        thumbnail: fallbackImage,
        duration: '38:45',
        publishedAt: '2025-01-12',
        videoUrl: 'https://www.youtube.com/@NBCFConline',
        channelTitle: 'NBCFC Online'
      }
    ];
    
    return {
      success: false,
      videos: fallbackVideos,
      count: fallbackVideos.length,
      error: error.message
    };
  }
}


