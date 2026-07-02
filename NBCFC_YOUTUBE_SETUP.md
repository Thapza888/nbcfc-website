# NBCFC YouTube Channel Setup

// Programmer by Thapza

## 🎥 **NBCFC YouTube Channel Configuration**

### **Your Channel Details**
- **Channel URL**: https://www.youtube.com/@NBCFConline
- **Channel Handle**: @NBCFConline
- **Integration Status**: ✅ Ready to configure

### **Quick Setup Steps**

**1. Get YouTube API Key**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project: "NBCFC Website"
3. Enable YouTube Data API v3
4. Create API Key
5. Copy the API key

**2. Update Environment Variables**
```bash
# Add to your .env file
YOUTUBE_API_KEY="your-actual-api-key-here"
YOUTUBE_CHANNEL_ID="@NBCFConline"
```

**3. Test Integration**
```bash
# Start development server
npm run dev

# Visit sermons page
http://localhost:3000/sermons
```

### **What Will Happen**

**✅ Automatic Integration:**
- Latest videos from @NBCFConline will appear on sermons page
- Professional video cards with thumbnails
- Click to watch on YouTube
- Responsive design for all devices

**✅ Fallback System:**
- If API fails, shows existing JSON sermons
- Error messages with direct YouTube link
- Loading states while fetching videos

**✅ SEO Benefits:**
- Videos indexed by Google
- YouTube's search ranking
- Social sharing capabilities

### **API Endpoints Ready**

**Latest Videos:**
```bash
GET /api/youtube?action=latest&maxResults=6
# Returns latest 6 videos from @NBCFConline
```

**Search Videos:**
```bash
GET /api/youtube?action=search&query=sermon&maxResults=5
# Search for "sermon" in @NBCFConline channel
```

**Specific Video:**
```bash
GET /api/youtube?action=video&videoId=VIDEO_ID
# Get details for specific video
```

### **Current Integration Points**

**✅ Sermons Page:**
- Shows latest videos from @NBCFConline
- Professional video cards
- "View All Sermons on YouTube" button

**✅ GetInvolved Component:**
- "Follow on YouTube" button links to @NBCFConline
- Social media integration

**✅ Error Fallbacks:**
- All error messages link to @NBCFConline
- Graceful degradation when API unavailable

### **Next Steps**

**Immediate (Today):**
1. ✅ Get YouTube API key from Google Cloud Console
2. ✅ Add API key to .env file
3. ✅ Test sermons page integration

**This Week:**
1. 📋 Upload sermon videos to @NBCFConline
2. 📋 Test video display and functionality
3. 📋 Verify mobile responsiveness

**Future Enhancements:**
1. 📋 Live streaming integration
2. 📋 Video analytics dashboard
3. 📋 Custom video player
4. 📋 Video search functionality

### **Benefits for NBCFC**

**✅ Professional Video Hosting:**
- YouTube's global CDN
- Automatic mobile optimization
- High-quality streaming

**✅ Easy Content Management:**
- Upload videos to YouTube
- Automatic website integration
- No additional hosting costs

**✅ SEO & Discovery:**
- Videos appear in Google search
- YouTube's recommendation algorithm
- Social sharing capabilities

**✅ Analytics & Insights:**
- View counts and engagement
- Audience demographics
- Performance metrics

Your NBCFC website is now **perfectly configured** for your @NBCFConline YouTube channel! 🎉

// Programmer by Thapza
