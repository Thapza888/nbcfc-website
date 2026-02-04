#!/bin/bash
# NBCFC YouTube API Setup Script
# Programmer by Thapza

echo "🎯 NBCFC YouTube API Setup"
echo "========================="
echo ""

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# NBCFC Website Environment Variables
# Programmer by Thapza

# YouTube API Configuration
NEXT_PUBLIC_YOUTUBE_API_KEY=your_youtube_api_key_here
YOUTUBE_CHANNEL_ID=UC_your_channel_id_here

# Database Configuration (if needed)
DATABASE_URL=postgresql://username:password@localhost:5432/nbcfc_db

# Next.js Configuration
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000
EOF
    echo "✅ .env.local file created!"
else
    echo "⚠️  .env.local already exists"
fi

echo ""
echo "🔧 Next Steps:"
echo "1. Get your YouTube API key from Google Cloud Console"
echo "2. Get your YouTube Channel ID from YouTube Studio"
echo "3. Update the values in .env.local file"
echo "4. Restart the development server: npm run dev"
echo ""
echo "📖 For detailed instructions, see: YOUTUBE_API_SETUP.md"
echo ""
echo "🚀 Ready to integrate YouTube API!"
