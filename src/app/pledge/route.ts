// /pledge — short, QR-friendly URL.
//
// Normally this is a 301 to `/new-building-project#pledge`, so the QR code can
// stay short and still land on the pledge form.
//
// While the pledge section is hidden the form is not on the page, so pointing
// at its anchor would drop the visitor at the top of the page with no
// explanation. It redirects to the campaign page itself instead — the page is
// public, so the visitor still lands on something real about the project rather
// than on a dead anchor or a 404.
//
// That redirect is a 307 rather than a 301 on purpose. A 301 is cached by
// browsers and by whatever sits between a QR scan and this route, so a
// permanent redirect issued while hidden would keep overriding the real
// destination long after the pledge section came back — including through a QR
// code printed today. A 307 is not cached, so the switch stays reversible.
//
// In production this redirects to the canonical www.nbcfc.co.za host so QR
// codes / printed slips always resolve to the live domain. In dev it stays
// on the current origin so contributors in the opencode verification browser
// don't break out of localhost.

import { NextResponse } from 'next/server';
import { PLEDGE_SECTION_VISIBLE } from '../../lib/pledge/visibility';

export const dynamic = 'force-dynamic';

export function GET(req: Request) {
  const url = new URL(req.url);
  const isDev = process.env.NODE_ENV !== 'production';
  const base = isDev ? url.origin : 'https://www.nbcfc.co.za';

  if (!PLEDGE_SECTION_VISIBLE) {
    return NextResponse.redirect(`${base}/new-building-project`, { status: 307 });
  }

  return NextResponse.redirect(`${base}/new-building-project#pledge`, { status: 301 });
}
