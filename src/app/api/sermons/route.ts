// Programmer by Thapza
// NBCFC Sermons API Route

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { sermons as fallbackSermons } from '../../../data/sermons'

export async function GET() {
  try {
    // Try to fetch from database first
    const sermons = await prisma.sermon.findMany({
      orderBy: { date: 'desc' }
    })
    
    return NextResponse.json(sermons)
  } catch (error) {
    console.error('Database error, using fallback data:', error)
    
    // Fallback to local JSON data when database is not available
    try {
      return NextResponse.json(fallbackSermons)
    } catch (fallbackError) {
      console.error('Fallback data error:', fallbackError)
      return NextResponse.json(
        { error: 'Failed to fetch sermons' },
        { status: 500 }
      )
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const sermon = await prisma.sermon.create({
      data: {
        title: body.title,
        speaker: body.speaker,
        date: new Date(body.date),
        description: body.description,
        videoUrl: body.videoUrl,
        audioUrl: body.audioUrl,
        thumbnail: body.thumbnail,
        duration: body.duration,
      }
    })
    
    return NextResponse.json(sermon, { status: 201 })
  } catch (error) {
    console.error('Database error, sermon creation not available:', error)
    return NextResponse.json(
      { error: 'Database not available for sermon creation' },
      { status: 503 }
    )
  }
}
