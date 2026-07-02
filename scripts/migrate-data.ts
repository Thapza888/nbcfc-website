// Programmer by Thapza
// NBCFC Data Migration Script

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting NBCFC data migration...')

  // Sample sermons data
  const sermonsData = [
    {
      title: "Faith Forward",
      speaker: "Pastor John Smith",
      date: new Date("2024-01-15"),
      description: "Moving forward in faith and trust",
      videoUrl: "https://example.com/video1",
      audioUrl: "https://example.com/audio1",
      thumbnail: "https://images.unsplash.com/photo-1504051771394-dd2e66b2e08f?w=640&q=75&auto=format",
      duration: "45:30"
    },
    {
      title: "Hope in Hard Times",
      speaker: "Pastor Sarah Johnson",
      date: new Date("2024-01-22"),
      description: "Finding hope when life gets difficult",
      videoUrl: "https://example.com/video2",
      audioUrl: "https://example.com/audio2",
      thumbnail: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=640&q=75&auto=format",
      duration: "42:15"
    }
  ]

  // Sample events data
  const eventsData = [
    {
      title: "Sunday Service",
      description: "Join us for worship and fellowship",
      date: new Date("2024-02-04"),
      time: "10:00 AM",
      location: "Main Sanctuary",
      image: "https://images.unsplash.com/photo-1507878866276-a947ef722fee?w=640&q=75&auto=format",
      category: "SERVICE" as const
    },
    {
      title: "Youth Group Meeting",
      description: "Weekly youth group gathering",
      date: new Date("2024-02-07"),
      time: "7:00 PM",
      location: "Youth Center",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=640&q=75&auto=format",
      category: "EVENT" as const
    }
  ]

  // Sample ministries data
  const ministriesData = [
    {
      name: "Youth Ministry",
      description: "Engaging young people in faith",
      leader: "Pastor Mike Davis",
      contact: "youth@nbcfc.com",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=640&q=75&auto=format",
      category: "YOUTH" as const
    },
    {
      name: "Children's Ministry",
      description: "Nurturing children's spiritual growth",
      leader: "Pastor Lisa Wilson",
      contact: "children@nbcfc.com",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=640&q=75&auto=format",
      category: "CHILDREN" as const
    }
  ]

  try {
    // Create sermons
    for (const sermon of sermonsData) {
      await prisma.sermon.create({ data: sermon })
      console.log(`Created sermon: ${sermon.title}`)
    }

    // Create events
    for (const event of eventsData) {
      await prisma.event.create({ data: event })
      console.log(`Created event: ${event.title}`)
    }

    // Create ministries
    for (const ministry of ministriesData) {
      await prisma.ministry.create({ data: ministry })
      console.log(`Created ministry: ${ministry.name}`)
    }

    console.log('Data migration completed successfully!')
  } catch (error) {
    console.error('Error during migration:', error)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
