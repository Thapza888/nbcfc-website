# YouTube API Setup Guide for NBCFC Website
# Programmer by Thapza

## 🎯 **YOUTUBE API INTEGRATION SETUP**

### **Step 1: Get YouTube API Key**

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create a New Project**
   - Click "Select a project" → "New Project"
   - Name: "NBCFC Website"
   - Click "Create"

3. **Enable YouTube Data API v3**
   - Go to "APIs & Services" → "Library"
   - Search for "YouTube Data API v3"
   - Click "Enable"

4. **Create API Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the generated API key

### **Step 2: Get Your YouTube Channel ID**

1. **Find Your Channel ID**
   - Go to your YouTube channel: https://www.youtube.com/@NBCFConline
   - Click on your profile picture → "YouTube Studio"
   - Go to "Settings" → "Channel" → "Basic info"
   - Your Channel ID will be displayed (starts with "UC")

### **Step 3: Configure Environment Variables**

1. **Create .env.local file** in the root directory:
```bash
# YouTube API Configuration
NEXT_PUBLIC_YOUTUBE_API_KEY=your_actual_api_key_here
YOUTUBE_CHANNEL_ID=UC_your_actual_channel_id_here
```

2. **Replace the placeholders:**
   - `your_actual_api_key_here` → Your Google API key
   - `UC_your_actual_channel_id_here` → Your YouTube Channel ID

### **Step 4: Test the Integration**

1. **Restart the development server:**
```bash
npm run dev
```

2. **Visit the Sermons page:**
   - Go to http://localhost:3000/sermons
   - Check if YouTube videos are loading

3. **Check the console:**
   - Open browser DevTools (F12)
   - Look for any API errors in the Console tab

### **Step 5: API Quotas and Limits**

- **Free Tier:** 10,000 units per day
- **Each API call:** ~100 units
- **Estimated videos per day:** ~100 videos
- **Monitor usage:** Google Cloud Console → APIs & Services → Quotas

### **🔧 Troubleshooting**

**Error: "API key not valid"**
- Check if the API key is correct
- Ensure YouTube Data API v3 is enabled
- Verify the API key has proper permissions

**Error: "Channel not found"**
- Verify the Channel ID is correct
- Make sure the channel is public
- Check if the channel has uploaded videos

**Error: "Quota exceeded"**
- Wait for quota to reset (24 hours)
- Consider upgrading to paid plan
- Optimize API calls to reduce usage

### **📱 Features Enabled**

✅ **Latest Videos** - Automatically fetch newest uploads
✅ **Video Details** - Title, description, thumbnail, duration
✅ **Fallback Content** - Shows sample videos when API fails
✅ **Error Handling** - Graceful degradation
✅ **Responsive Design** - Works on all devices

### **🚀 Next Steps**

1. **Set up the API key** following the steps above
2. **Test the integration** on the Sermons page
3. **Monitor usage** in Google Cloud Console
4. **Customize video display** as needed

**The YouTube API integration is now ready to use!** 🎉
