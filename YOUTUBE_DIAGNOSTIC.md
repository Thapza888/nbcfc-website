# YouTube API Diagnostic Guide
## Programmer by Thapza

## 🔍 **Why Sermons Page Isn't Pulling YouTube Videos**

### **Common Issues & Solutions**

#### **1. API Key Not Configured**
**Problem:** YouTube API key is missing or incorrect

**Check:**
- Open browser console (F12) on sermons page
- Look for: `❌ YouTube API key not configured`
- Check server logs for API key errors

**Solution:**
1. Get YouTube API key from Google Cloud Console
2. Add to `.env.local`:
   ```
   YOUTUBE_API_KEY=your_actual_api_key_here
   ```
3. Restart development server

#### **2. Channel ID Not Resolved**
**Problem:** Channel handle @NBCFConline can't be resolved to channel ID

**Check:**
- Look for: `⚠️ Could not resolve channel ID`
- Check if channel ID is manually set

**Solution:**
1. Get actual channel ID from YouTube Studio
2. Add to `.env.local`:
   ```
   YOUTUBE_CHANNEL_ID=UC_actual_channel_id_here
   ```
3. Channel ID format: `UCxxxxxxxxxxxxxxxxxxxxxx`

#### **3. API Quota Exceeded**
**Problem:** Daily API quota (10,000 units) exceeded

**Check:**
- Look for: `403 Forbidden` or quota errors
- Check Google Cloud Console → APIs & Services → Quotas

**Solution:**
- Wait for quota reset (daily)
- Or upgrade API quota

#### **4. Videos Not Found**
**Problem:** Search query not finding videos

**Check:**
- Look for: `⚠️ No videos found in search results`
- Verify channel has public videos

**Solution:**
- Ensure videos are public on YouTube
- Check if channel ID is correct

## 🛠️ **Diagnostic Tools**

### **Test API Endpoint**
Visit: `http://localhost:3000/api/youtube/test`

This will show:
- ✅ API key status
- ✅ Channel ID status  
- ✅ Video fetch test results
- ✅ Sample video data

### **Check Browser Console**
Open DevTools (F12) → Console tab

Look for:
- `🔄 Fetching YouTube videos...`
- `✅ Successfully loaded X YouTube videos`
- `❌ Error loading YouTube videos`
- `⚠️ Using fallback content`

### **Check Network Tab**
Open DevTools (F12) → Network tab

Look for:
- Request to `/api/youtube?action=latest&maxResults=6`
- Response status (200 = success, 500 = error)
- Response body (check for `success: true`)

## 📋 **Step-by-Step Fix**

### **Step 1: Verify Environment Variables**
```bash
# Check if .env.local exists
cat .env.local

# Should contain:
YOUTUBE_API_KEY=your_key_here
YOUTUBE_CHANNEL_ID=UC_your_channel_id_here
```

### **Step 2: Test API Directly**
```bash
# Test the API endpoint
curl http://localhost:3000/api/youtube/test
```

### **Step 3: Check Server Logs**
Look for detailed error messages in terminal where `npm run dev` is running

### **Step 4: Verify API Key**
1. Go to Google Cloud Console
2. Check API key is enabled
3. Verify YouTube Data API v3 is enabled
4. Check API key restrictions

## 🎯 **Expected Behavior**

### **When Working:**
- Console shows: `✅ Successfully loaded X YouTube videos`
- Videos display with actual YouTube thumbnails
- Thumbnails load from `i.ytimg.com` or `googleusercontent.com`
- Clicking videos opens YouTube

### **When Not Working:**
- Console shows: `⚠️ Using fallback content`
- Fallback videos display (generic thumbnails)
- Error messages in console

## 🔧 **Alternative Approach**

If API continues to fail, we can:
1. Use YouTube RSS feed (no API key needed)
2. Use YouTube embed API (client-side)
3. Manual video list (JSON file with video IDs)

Let me know which approach you prefer!

