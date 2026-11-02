// /pledge — short, QR-friendly URL → 301 to the campaign hub.
//
// The campaign — pledges, vision, renders, progress — lives in one place
// (`/new-building-project`); the pledge form opens under the #pledge anchor.
//
// In production this redirects to the canonical www.nbcfc.co.za host so QR
// codes / printed slips always resolve to the live domain. In dev it stays
// on the current origin so contributors in the opencode verification browser
// don't break out of localhost.

import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET(req: Request) {
  const url = new URL(req.url);
  const isDev = process.env.NODE_ENV !== 'production';
  const base = isDev ? url.origin : 'https://www.nbcfc.co.za';
  return NextResponse.redirect(`${base}/new-building-project#pledge`, { status: 301 });
}
