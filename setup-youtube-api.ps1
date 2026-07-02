# NBCFC YouTube API Setup Script
# Programmer by Thapza

Write-Host "NBCFC YouTube API Setup" -ForegroundColor Cyan
Write-Host "======================" -ForegroundColor Cyan
Write-Host ""

# Check if .env.local exists
if (-not (Test-Path ".env.local")) {
    Write-Host "Creating .env.local file..." -ForegroundColor Yellow
    
    $envContent = @"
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
"@
    
    $envContent | Out-File -FilePath ".env.local" -Encoding UTF8
    Write-Host "SUCCESS: .env.local file created!" -ForegroundColor Green
} else {
    Write-Host "WARNING: .env.local already exists" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "1. Get your YouTube API key from Google Cloud Console" -ForegroundColor White
Write-Host "2. Get your YouTube Channel ID from YouTube Studio" -ForegroundColor White
Write-Host "3. Update the values in .env.local file" -ForegroundColor White
Write-Host "4. Restart the development server: npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see: YOUTUBE_API_SETUP.md" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ready to integrate YouTube API!" -ForegroundColor Green