# NBCFC Website Deployment Guide
# Programmer by Thapza

## 🚀 **DEPLOYMENT OPTIONS**

### **Option 1: Vercel (Recommended)**
**Best for:** Next.js applications, automatic deployments, free hosting

#### **Steps:**
1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

4. **Set Environment Variables:**
   - Go to Vercel Dashboard → Project → Settings → Environment Variables
   - Add:
     - `NEXT_PUBLIC_YOUTUBE_API_KEY` = `AIzaSyCE3Wdln25iV_NOBdqZQVuS90BHA033bFI`
     - `YOUTUBE_CHANNEL_ID` = `UCWMIZOZAbP9TXTzi4BIEjlg`

### **Option 2: Netlify**
**Best for:** Static sites, easy drag-and-drop deployment

#### **Steps:**
1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `out` folder
   - Set environment variables in Site Settings

### **Option 3: GitHub Pages**
**Best for:** Free hosting, GitHub integration

#### **Steps:**
1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Deploy NBCFC website"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to Repository → Settings → Pages
   - Select source: GitHub Actions
   - Use Next.js deployment action

## 🔧 **PRE-DEPLOYMENT CHECKLIST**

### **✅ Environment Variables:**
- [x] YouTube API Key configured
- [x] YouTube Channel ID configured
- [x] Environment file created

### **✅ Build Configuration:**
- [x] Vercel config present
- [x] Package.json scripts ready
- [x] Next.js configuration complete

### **✅ Features Ready:**
- [x] YouTube API integration
- [x] Responsive design
- [x] Professional navigation
- [x] Sermons page functional

## 📱 **DEPLOYMENT COMMANDS**

### **Quick Deploy (Vercel):**
```bash
# Install Vercel CLI
npm i -g vercel

# Login and deploy
vercel login
vercel --prod
```

### **Build for Production:**
```bash
# Build the project
npm run build

# Start production server
npm start
```

## 🌐 **POST-DEPLOYMENT**

### **1. Set Environment Variables:**
- **Vercel:** Dashboard → Project → Settings → Environment Variables
- **Netlify:** Site Settings → Environment Variables
- **GitHub Pages:** Repository Secrets

### **2. Test Live Site:**
- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Sermons page shows YouTube videos
- [ ] Mobile responsive
- [ ] All links functional

### **3. Domain Setup (Optional):**
- **Custom Domain:** Add in hosting platform settings
- **SSL Certificate:** Usually auto-generated
- **DNS Configuration:** Point domain to hosting platform

## 🎯 **RECOMMENDED DEPLOYMENT**

**For NBCFC Website, I recommend Vercel because:**
- ✅ **Perfect for Next.js** - Built by the Next.js team
- ✅ **Automatic deployments** - Deploy on every git push
- ✅ **Free tier** - Generous limits for church websites
- ✅ **Environment variables** - Easy YouTube API setup
- ✅ **Custom domains** - Free SSL certificates
- ✅ **Global CDN** - Fast loading worldwide

## 🚀 **READY TO DEPLOY!**

Your NBCFC website is ready for live deployment with:
- ✅ YouTube API integration
- ✅ Professional design
- ✅ Mobile responsive
- ✅ All pages functional
- ✅ Environment configured

**Choose your deployment method and go live!** 🎉
