# NBCFC Backend Setup Guide

// Programmer by Thapza

## 🗄️ **Database & API Setup Complete!**

### **What Was Added**

**1. Database Layer:**
- ✅ **PostgreSQL** - Production-ready database
- ✅ **Prisma ORM** - Type-safe database queries
- ✅ **Database Schema** - Complete NBCFC data models

**2. REST API:**
- ✅ **Sermons API** - `/api/sermons` (GET, POST)
- ✅ **Events API** - `/api/events` (GET, POST)
- ✅ **Ministries API** - `/api/ministries` (GET, POST)

**3. Data Migration:**
- ✅ **Migration Script** - Move JSON data to database
- ✅ **Sample Data** - Pre-populated with NBCFC content

## 🚀 **Getting Started**

### **1. Database Setup**
```bash
# Install PostgreSQL locally or use cloud service
# Update .env file with your database URL:
DATABASE_URL="postgresql://username:password@localhost:5432/nbcfc_db?schema=public"
```

### **2. Run Database Migration**
```bash
# Create database tables
npm run db:migrate

# Seed with sample data
npm run db:seed
```

### **3. Start Development Server**
```bash
npm run dev
```

## 📊 **Database Schema**

### **Sermons Table**
```sql
- id (String, Primary Key)
- title (String)
- speaker (String)
- date (DateTime)
- description (String)
- videoUrl (String, Optional)
- audioUrl (String, Optional)
- thumbnail (String, Optional)
- duration (String, Optional)
- createdAt (DateTime)
- updatedAt (DateTime)
```

### **Events Table**
```sql
- id (String, Primary Key)
- title (String)
- description (String)
- date (DateTime)
- time (String)
- location (String)
- image (String, Optional)
- category (EventCategory: SERVICE, EVENT, MEETING, SPECIAL)
- createdAt (DateTime)
- updatedAt (DateTime)
```

### **Ministries Table**
```sql
- id (String, Primary Key)
- name (String)
- description (String)
- leader (String)
- contact (String)
- image (String, Optional)
- category (MinistryCategory: YOUTH, ADULTS, CHILDREN, SENIORS, OUTREACH)
- createdAt (DateTime)
- updatedAt (DateTime)
```

## 🔌 **API Endpoints**

### **Sermons API**
```bash
# Get all sermons
GET /api/sermons

# Create new sermon
POST /api/sermons
Content-Type: application/json
{
  "title": "Sermon Title",
  "speaker": "Pastor Name",
  "date": "2024-01-15",
  "description": "Sermon description",
  "videoUrl": "https://example.com/video",
  "audioUrl": "https://example.com/audio",
  "thumbnail": "https://example.com/image.jpg",
  "duration": "45:30"
}
```

### **Events API**
```bash
# Get all events
GET /api/events

# Create new event
POST /api/events
Content-Type: application/json
{
  "title": "Event Title",
  "description": "Event description",
  "date": "2024-02-04",
  "time": "10:00 AM",
  "location": "Main Sanctuary",
  "image": "https://example.com/image.jpg",
  "category": "SERVICE"
}
```

### **Ministries API**
```bash
# Get all ministries
GET /api/ministries

# Create new ministry
POST /api/ministries
Content-Type: application/json
{
  "name": "Ministry Name",
  "description": "Ministry description",
  "leader": "Leader Name",
  "contact": "contact@nbcfc.com",
  "image": "https://example.com/image.jpg",
  "category": "YOUTH"
}
```

## 🛠️ **Available Scripts**

```bash
# Database Management
npm run db:generate    # Generate Prisma client
npm run db:migrate     # Run database migrations
npm run db:seed        # Seed database with sample data
npm run db:studio      # Open Prisma Studio (database GUI)

# Development
npm run dev           # Start development server
npm run build         # Build for production
npm run start         # Start production server
npm run type-check    # TypeScript type checking
```

## 🎯 **Next Steps**

1. **Set up PostgreSQL database** (local or cloud)
2. **Update .env file** with database connection
3. **Run migrations** to create tables
4. **Seed database** with sample data
5. **Update components** to use API endpoints instead of JSON files

## 🔧 **Production Deployment**

For production deployment:
1. **Set up PostgreSQL database** (AWS RDS, Supabase, etc.)
2. **Update DATABASE_URL** in production environment
3. **Run migrations** in production
4. **Deploy to Vercel/Netlify** with database connection

Your NBCFC website now has a **production-ready backend** with database and API! 🎉

// Programmer by Thapza
