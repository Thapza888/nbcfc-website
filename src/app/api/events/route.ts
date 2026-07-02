// Programmer by Thapza
// NBCFC Events API Route

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { events as fallbackEvents } from '../../../data/events'

export async function GET() {
  try {
    // Try to fetch from database first
    const events = await prisma.event.findMany({
      orderBy: { date: 'asc' }
    })
    
    return NextResponse.json(events)
  } catch (error) {
    console.error('Database error, using fallback data:', error)
    
    // Fallback to local JSON data when database is not available
    try {
      return NextResponse.json(fallbackEvents)
    } catch (fallbackError) {
      console.error('Fallback data error:', fallbackError)
      return NextResponse.json(
        { error: 'Failed to fetch events' },
        { status: 500 }
      )
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const event = await prisma.event.create({
      data: {
        title: body.title,
        description: body.description,
        date: new Date(body.date),
        time: body.time,
        location: body.location,
        image: body.image,
        category: body.category,
      }
    })
    
    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error('Error creating event:', error)
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    )
  }
}
