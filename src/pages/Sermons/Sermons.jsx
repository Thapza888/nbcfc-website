// Programmer by Thapza
// NBCFC EPIC Sermons Page - Modern Design with YouTube Integration

'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeInLeft, fadeInRight } from '../../components/Animations/Animations';
import { fetchYouTubeVideos } from '../../lib/cms';
import { Play, Calendar, User, Clock, Search, Filter, Youtube, ExternalLink, Star, Heart } from 'lucide-react';
import { YouTubeVideoCard } from '../../components/YouTube/YouTubePlayer';
import './Sermons.css';
import '../../components/YouTube/YouTubePlayer.css';

function Sermons() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const sermonSeries = [
    { id: 'all', name: 'All Sermons', count: 48 },
    { id: 'encounter-god', name: 'Encounter God', count: 12 },
    { id: 'freedom', name: 'Live in Freedom', count: 10 },
    { id: 'purpose', name: 'Discover Purpose', count: 8 },
    { id: 'difference', name: 'Make a Difference', count: 8 },
    { id: 'supernatural', name: 'Supernatural Power', count: 10 }
  ];

  return (
    <div className="sermons">
      {/* Hero Section */}
      <motion.section 
        className="sermons__hero"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="sermons__hero-background">
          <motion.img
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1761052742/566485201_18534332326060936_3980048508849190504_n_orpt5x.webp"
            alt="NBCFC Worship"
            className="sermons__hero-image"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <div className="sermons__hero-overlay"></div>
        </div>
        
        <div className="sermons__hero-content">
          <motion.div 
            className="sermons__hero-text"
            variants={fadeInUp}
          >
            <h1 className="sermons__hero-title" style={{color: 'var(--nbcfc-primary)'}}>
              Experience EPIC Teaching
            </h1>
            <p className="sermons__hero-subtitle">
              Discover powerful messages that will transform your life and deepen your relationship with God
            </p>
            <div className="sermons__hero-stats">
              <div className="sermons__stat">
                <span className="sermons__stat-number">48+</span>
                <span className="sermons__stat-label">Sermons</span>
              </div>
              <div className="sermons__stat">
                <span className="sermons__stat-number">6</span>
                <span className="sermons__stat-label">Series</span>
              </div>
              <div className="sermons__stat">
                <span className="sermons__stat-number">Weekly</span>
                <span className="sermons__stat-label">Updates</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Search and Filter Section */}
      <motion.section 
        className="sermons__controls"
        variants={fadeInUp}
        initial="initial"
        animate="animate"
      >
        <div className="sermons__container">
          <div className="sermons__search-bar">
            <Search className="sermons__search-icon" />
            <input
              type="text"
              placeholder="Search sermons, speakers, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="sermons__search-input"
            />
          </div>
          
          <div className="sermons__filters">
            <div className="sermons__filter-group">
              <Filter className="sermons__filter-icon" />
              <select 
                value={selectedSeries} 
                onChange={(e) => setSelectedSeries(e.target.value)}
                className="sermons__filter-select"
              >
                {sermonSeries.map(series => (
                  <option key={series.id} value={series.id}>
                    {series.name} ({series.count})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="sermons__filter-group">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sermons__filter-select"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Popular</option>
                <option value="series">By Series</option>
              </select>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Current Series Highlight */}
      <motion.section 
        className="sermons__current-series"
        variants={fadeInUp}
        initial="initial"
        animate="animate"
      >
        <div className="sermons__container">
          <div className="sermons__series-card">
            <div className="sermons__series-content">
              <div className="sermons__series-badge">Current Series</div>
              <h2 className="sermons__series-title" style={{color: 'var(--nbcfc-primary)'}}>
                Supernatural Power
              </h2>
              <p className="sermons__series-description">
                Activate this generation in the supernatural power of God. This series will help you 
                understand and walk in the miraculous, experiencing God's power in every area of your life.
              </p>
              <div className="sermons__series-meta">
                <span className="sermons__series-episodes">10 Episodes</span>
                <span className="sermons__series-duration">50 min avg</span>
              </div>
              <div className="sermons__series-actions">
                <a 
                  href="#latest-sermons" 
                  className="sermons__series-btn sermons__series-btn--primary"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('latest-sermons')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Play className="sermons__btn-icon" />
                  Watch Latest
                </a>
                <a 
                  href="https://www.youtube.com/@NBCFConline" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sermons__series-btn sermons__series-btn--secondary"
                >
                  <Youtube className="sermons__btn-icon" />
                  View Playlist
                </a>
              </div>
            </div>
            <div 
              className="sermons__series-image"
              onClick={() => window.open('https://www.youtube.com/@NBCFConline', '_blank', 'noopener,noreferrer')}
              style={{ cursor: 'pointer' }}
            >
              <img 
                src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1761052742/566485201_18534332326060936_3980048508849190504_n_orpt5x.webp" 
                alt="Supernatural Power Series"
                className="sermons__series-thumbnail"
              />
              <div className="sermons__series-play-overlay">
                <Play className="sermons__play-icon" />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* YouTube Videos Section */}
      <motion.section 
        id="latest-sermons"
        className="sermons__youtube-section"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <div className="sermons__container">
          <div className="sermons__section-header">
            <h2 className="sermons__section-title" style={{color: 'var(--nbcfc-primary)'}}>
              Latest Sermons
            </h2>
            <p className="sermons__section-subtitle">
              Fresh messages uploaded weekly from our Sunday services
            </p>
          </div>
          
          <YouTubeSermonsSection />
        </div>
      </motion.section>

      {/* Featured Sermons Section */}
      <motion.section 
        className="sermons__featured-section"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <div className="sermons__container">
          <div className="sermons__section-header">
            <h2 className="sermons__section-title" style={{color: 'var(--nbcfc-primary)'}}>
              Featured Messages
            </h2>
            <p className="sermons__section-subtitle">
              Powerful sermons that have impacted our community
            </p>
          </div>
          
          <SermonsGrid />
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section 
        className="sermons__cta"
        variants={fadeInUp}
        initial="initial"
        animate="animate"
      >
        <div className="sermons__container">
          <div className="sermons__cta-content">
            <h3 className="sermons__cta-title" style={{color: 'var(--nbcfc-primary)'}}>
              Join Us This Sunday
            </h3>
            <p className="sermons__cta-description">
              Experience powerful teaching and worship in person. There's always room for you at NBCFC.
            </p>
            <div className="sermons__cta-actions">
              <a href="/about#visit-us" className="sermons__cta-btn sermons__cta-btn--primary">
                <Calendar className="sermons__btn-icon" />
                Service Times
              </a>
              <a href="/about#visit-us" className="sermons__cta-btn sermons__cta-btn--secondary">
                <ExternalLink className="sermons__btn-icon" />
                Find Us
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

function YouTubeSermonsSection() {
  const [youtubeVideos, setYoutubeVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to extract video ID from YouTube URL
  const extractVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  // Helper function to get YouTube video URL
  const getVideoUrl = (video) => {
    if (video.videoUrl) {
      return video.videoUrl;
    }
    if (video.id && !video.id.startsWith('fallback-')) {
      return `https://www.youtube.com/watch?v=${video.id}`;
    }
    return 'https://www.youtube.com/@NBCFConline';
  };

  // Handle video card click
  const handleVideoClick = (video) => {
    const videoUrl = getVideoUrl(video);
    window.open(videoUrl, '_blank', 'noopener,noreferrer');
  };

  // Fallback content for when YouTube API is not available
  const fallbackImage = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';
  
  const fallbackVideos = [
    {
      id: 'fallback-1',
      title: 'Activating the Supernatural Power of God',
      description: 'Learn how to walk in the miraculous power of God in your daily life.',
      thumbnail: fallbackImage,
      videoUrl: 'https://www.youtube.com/@NBCFConline',
      publishedAt: new Date().toISOString(),
      duration: '50:30',
      viewCount: '0'
    },
    {
      id: 'fallback-2', 
      title: 'Living in Freedom Through Christ',
      description: 'Discover the freedom that comes from walking with Jesus.',
      thumbnail: fallbackImage,
      videoUrl: 'https://www.youtube.com/@NBCFConline',
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      duration: '45:15',
      viewCount: '0'
    },
    {
      id: 'fallback-3',
      title: 'Discovering Your God-Given Purpose',
      description: 'Find your unique calling and purpose in God\'s kingdom.',
      thumbnail: fallbackImage,
      videoUrl: 'https://www.youtube.com/@NBCFConline',
      publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      duration: '48:20',
      viewCount: '0'
    },
    {
      id: 'fallback-4',
      title: 'Making a Difference in Your Community',
      description: 'How to impact your world for Christ and make a lasting difference.',
      thumbnail: fallbackImage,
      videoUrl: 'https://www.youtube.com/@NBCFConline',
      publishedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
      duration: '52:10',
      viewCount: '0'
    },
    {
      id: 'fallback-5',
      title: 'Encountering God in Worship',
      description: 'Experience the presence of God through authentic worship.',
      thumbnail: fallbackImage,
      videoUrl: 'https://www.youtube.com/@NBCFConline',
      publishedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
      duration: '46:45',
      viewCount: '0'
    },
    {
      id: 'fallback-6',
      title: 'Walking in Faith and Miracles',
      description: 'Understanding faith and how to see miracles in your life.',
      thumbnail: fallbackImage,
      videoUrl: 'https://www.youtube.com/@NBCFConline',
      publishedAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
      duration: '49:30',
      viewCount: '0'
    }
  ];

  useEffect(() => {
    const loadYouTubeVideos = async () => {
      try {
        setLoading(true);
        console.log('🔄 Fetching YouTube videos...');
        
        const result = await fetchYouTubeVideos({ maxResults: 6 });
        
        console.log('📊 API Response:', {
          success: result.success,
          videoCount: result.videos?.length || 0,
          error: result.error
        });
        
        // Check if we got videos (success can be true even with 0 videos)
        if (result.videos && result.videos.length > 0) {
          // Ensure all videos use actual YouTube thumbnails
          const videosWithThumbnails = result.videos.map(video => {
            // Always use YouTube thumbnail - construct if not provided
            let thumbnail = video.thumbnail;
            
            // If no thumbnail or it's not a YouTube URL, construct it from video ID
            if (!thumbnail || (!thumbnail.includes('ytimg.com') && !thumbnail.includes('googleusercontent.com'))) {
              if (video.id && !video.id.startsWith('fallback-')) {
                // Use actual YouTube thumbnail URL format
                thumbnail = `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
              }
            }
            
            return {
              ...video,
              thumbnail: thumbnail, // Always YouTube thumbnail
              // Ensure video URL is correct
              videoUrl: video.videoUrl || (video.id ? `https://www.youtube.com/watch?v=${video.id}` : 'https://www.youtube.com/@NBCFConline')
            };
          });
          setYoutubeVideos(videosWithThumbnails);
          console.log(`✅ Successfully loaded ${videosWithThumbnails.length} YouTube videos from NBCFC channel`);
          console.log('📹 Videos:', videosWithThumbnails.map(v => ({ 
            id: v.id, 
            title: v.title.substring(0, 50) + '...', 
            thumbnail: v.thumbnail?.substring(0, 50) + '...',
            isYouTubeThumbnail: v.thumbnail?.includes('ytimg.com') || v.thumbnail?.includes('googleusercontent.com')
          })));
        } else {
          console.warn('⚠️ Using fallback content. API Error:', result.error);
          console.warn('💡 Check if YouTube API key is configured in environment variables');
          setYoutubeVideos(fallbackVideos);
        }
      } catch (err) {
        console.error('❌ Error loading YouTube videos:', err);
        console.error('Error details:', err.message, err.stack);
        setYoutubeVideos(fallbackVideos);
      } finally {
        setLoading(false);
      }
    };

    loadYouTubeVideos();
  }, []);

  if (loading) {
    return (
      <div className="sermons__loading-container">
        <div className="sermons__loading">
          <div className="sermons__loading-spinner"></div>
          <p>Loading latest sermons...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sermons__youtube-content">
      <div className="sermons__youtube-grid">
        {youtubeVideos.map((video, index) => {
          const videoUrl = getVideoUrl(video);
          return (
            <motion.div
              key={video.id}
              className="sermons__youtube-card"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => handleVideoClick(video)}
              style={{ cursor: 'pointer' }}
            >
              <div className="sermons__youtube-card-content">
              <div className="sermons__youtube-thumbnail">
                <img 
                  src={(() => {
                    // Always use YouTube thumbnail URL
                    if (video.id && !video.id.startsWith('fallback-')) {
                      // If we have a video ID, use YouTube thumbnail
                      if (video.thumbnail && (video.thumbnail.includes('ytimg.com') || video.thumbnail.includes('googleusercontent.com'))) {
                        return video.thumbnail; // Use provided YouTube thumbnail
                      }
                      // Construct YouTube thumbnail URL
                      return `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
                    }
                    // Fallback for non-YouTube videos - use NBCFC logo
                    return video.thumbnail || 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';
                  })()}
                  alt={video.title}
                  className="sermons__youtube-image"
                  onError={(e) => {
                    // Fallback to different YouTube thumbnail sizes if maxresdefault fails
                    const videoId = video.id || extractVideoId(video.videoUrl);
                    if (videoId && !videoId.startsWith('fallback-')) {
                      const currentSrc = e.target.src;
                      // Try different YouTube thumbnail sizes in order
                      const thumbnailSizes = [
                        `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
                        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
                        `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
                        `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
                        `https://i.ytimg.com/vi/${videoId}/default.jpg`
                      ];
                      const currentIndex = thumbnailSizes.findIndex(url => currentSrc.includes(url.split('/').pop() || ''));
                      if (currentIndex >= 0 && currentIndex < thumbnailSizes.length - 1) {
                        e.target.src = thumbnailSizes[currentIndex + 1];
                      } else if (currentIndex === -1) {
                        // If current src doesn't match any, try hqdefault
                        e.target.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
                      }
                    }
                  }}
                  loading="lazy"
                />
                <div className="sermons__youtube-play-overlay">
                  <Play className="sermons__play-icon" />
                </div>
                {video.duration && (
                  <div className="sermons__youtube-duration">{video.duration}</div>
                )}
              </div>
                <div className="sermons__youtube-info">
                  <h3 className="sermons__youtube-title">{video.title}</h3>
                  <p className="sermons__youtube-description">
                    {video.description ? (video.description.length > 120 ? video.description.substring(0, 120) + '...' : video.description) : 'Watch this powerful message from NBCFC.'}
                  </p>
                  <div className="sermons__youtube-meta">
                    <span className="sermons__youtube-date">
                      {new Date(video.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    {video.viewCount && (
                      <span className="sermons__youtube-views">
                        {parseInt(video.viewCount) >= 1000 
                          ? `${(parseInt(video.viewCount) / 1000).toFixed(1)}K views`
                          : `${video.viewCount} views`}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <div className="sermons__youtube-actions">
        <a 
          href="https://www.youtube.com/@NBCFConline" 
          target="_blank" 
          rel="noopener noreferrer"
          className="sermons__youtube-link"
        >
          <Youtube className="sermons__btn-icon" />
          View All Sermons on YouTube
        </a>
      </div>
    </div>
  );
}

function SermonsGrid() {
  const [items, setItems] = useState([]);
  
  // Helper function to extract video ID from YouTube URL
  const extractVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  // Handle featured sermon click
  const handleSermonClick = (sermon) => {
    if (sermon.videoUrl) {
      window.open(sermon.videoUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.open('https://www.youtube.com/@NBCFConline', '_blank', 'noopener,noreferrer');
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // Try to fetch from API first, fallback to JSON
        const response = await fetch('/api/sermons');
        if (response.ok) {
          const data = await response.json();
          if (mounted) setItems(data);
        } else {
          // Fallback to JSON data
          const { sermons } = await import('../../data/sermons');
          if (mounted) setItems(sermons);
        }
      } catch (error) {
        console.error('Error fetching sermons:', error);
        // Fallback to JSON data
        const { sermons } = await import('../../data/sermons');
        if (mounted) setItems(sermons);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (items.length === 0) {
    return null; // Hide if no items
  }

  return (
    <div className="sermons__featured-content">
      <div className="sermons__featured-grid">
        {items.map((sermon, index) => (
          <motion.article 
            key={sermon.id} 
            className="sermons__featured-card"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <div 
              className="sermons__featured-image"
              onClick={() => handleSermonClick(sermon)}
              style={{ cursor: 'pointer' }}
            >
              {sermon.thumbnail ? (
                <img
                  src={sermon.thumbnail}
                  alt={sermon.title}
                  className="sermons__featured-thumb"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 320px"
                  onError={(e) => {
                    // Fallback to NBCFC logo if image fails to load
                    e.target.src = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';
                  }}
                />
              ) : (
                <div className="sermons__featured-placeholder">
                  <img
                    src="https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng"
                    alt="NBCFC Logo"
                    className="sermons__featured-placeholder-img"
                  />
                  <Play className="sermons__play-icon" />
                  <span>Watch Video</span>
                </div>
              )}
              <div className="sermons__featured-play-overlay">
                <Play className="sermons__play-icon" />
              </div>
              <div className="sermons__featured-duration">{sermon.duration || '45 min'}</div>
            </div>
            
            <div className="sermons__featured-content">
              <div className="sermons__featured-meta">
                <span className="sermons__featured-series">{sermon.series || 'Featured'}</span>
                <span className="sermons__featured-date">
                  {new Date(sermon.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
              
              <h3 className="sermons__featured-title">
                {sermon.title}
              </h3>
              
              <p className="sermons__featured-speaker">
                <User className="sermons__meta-icon" />
                {sermon.speaker}
              </p>
              
              {sermon.description && (
                <p className="sermons__featured-description">
                  {sermon.description.length > 100 ? sermon.description.substring(0, 100) + '...' : sermon.description}
                </p>
              )}
              
              <div className="sermons__featured-actions">
                <a 
                  href={sermon.videoUrl || 'https://www.youtube.com/@NBCFConline'} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sermons__featured-btn sermons__featured-btn--primary"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <Play className="sermons__btn-icon" />
                  Watch Now
                </a>
                <a
                  href="https://www.youtube.com/@NBCFConline"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sermons__featured-favorite"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  title="View on YouTube"
                >
                  <Youtube className="sermons__btn-icon" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Sermons;