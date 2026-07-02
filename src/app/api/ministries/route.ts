// Programmer by Thapza
// NBCFC Ministries API Route

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET() {
  try {
    const ministries = await prisma.ministry.findMany({
      orderBy: { name: 'asc' }
    })
    
    return NextResponse.json(ministries)
  } catch (error) {
    console.error('Error fetching ministries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ministries' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const ministry = await prisma.ministry.create({
      data: {
        name: body.name,
        description: body.description,
        leader: body.leader,
        contact: body.contact,
        image: body.image,
        category: body.category,
      }
    })
    
    return NextResponse.json(ministry, { status: 201 })
  } catch (error) {
    console.error('Error creating ministry:', error)
    return NextResponse.json(
      { error: 'Failed to create ministry' },
      { status: 500 }
    )
  }
}
