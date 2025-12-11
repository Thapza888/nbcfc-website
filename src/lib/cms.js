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
    const { maxResults = 6, action = 'latest' } = options;
    const res = await fetch(`/api/youtube?action=${action}&maxResults=${maxResults}`, { 
      cache: 'no-cache' 
    });
    
    if (!res.ok) throw new Error('YouTube API error');
    const data = await res.json();
    
    return {
      success: data.success,
      videos: data.videos || [],
      count: data.count || 0,
      error: data.error
    };
  } catch (error) {
    console.error('YouTube API Error:', error.message);
    
    // Return fallback data
    const fallbackVideos = [
      {
        id: 'fallback-1',
        title: 'Welcome to NBCFC - Experience God\'s Love',
        description: 'Join us for powerful worship and teaching that will transform your life.',
        thumbnail: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1761052742/566485201_18534332326060936_3980048508849190504_n_orpt5x.webp',
        duration: '45:30',
        publishedAt: '2025-01-26',
        videoUrl: 'https://www.youtube.com/@NBCFConline',
        channelTitle: 'NBCFC Online'
      },
      {
        id: 'fallback-2',
        title: 'Supernatural Power Series - Part 1',
        description: 'Discover the supernatural power available to every believer in Christ.',
        thumbnail: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1761052742/566485201_18534332326060936_3980048508849190504_n_orpt5x.webp',
        duration: '42:15',
        publishedAt: '2025-01-19',
        videoUrl: 'https://www.youtube.com/@NBCFConline',
        channelTitle: 'NBCFC Online'
      },
      {
        id: 'fallback-3',
        title: 'Living in Freedom - Breaking Chains',
        description: 'Learn how to break free from bondage and live in the freedom Christ provides.',
        thumbnail: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1761052742/566485201_18534332326060936_3980048508849190504_n_orpt5x.webp',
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


