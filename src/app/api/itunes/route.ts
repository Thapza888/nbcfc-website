import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const APPLE_BASE_URL = 'https://itunes.apple.com';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get('path')?.trim();

  if (!path) {
    return NextResponse.json({ error: 'Missing path query parameter' }, { status: 400 });
  }

  const targetUrl = `${APPLE_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'Accept': 'application/json',
      },
    });

    const contentType = response.headers.get('content-type') || 'application/json';
    const body = await response.text();

    return new NextResponse(body, {
      status: response.status,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'no-store, max-age=0, must-revalidate',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Unable to fetch iTunes data', details: String(error) },
      { status: 502 }
    );
  }
}
