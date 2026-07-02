import React from 'react';
import { Metadata } from 'next';
import HeartbeatConferencePromo from '../../pages/HeartbeatConferencePromo/HeartbeatConferencePromo';
import {
  HEARTBEAT_EVENT,
  HEARTBEAT_HERO_IMAGE,
  HEARTBEAT_VENUE,
} from '../../lib/heartbeatConferencePromo.data';
import { getEventSchema, serializeJsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  title: "Heartbeat Women's Conference • NBCFC",
  description:
    "Join NBCFC Women for the Heartbeat Women's Conference on 28–29 August 2026 with Ps Tyneal van der Westhuizen, Dr Pearl Kupe, and Ps Lillian van der Westhuizen. Free admission — registration required.",
  openGraph: {
    title: "Heartbeat Women's Conference • NBCFC",
    description:
      'A two-day women\'s gathering at NBCFC Boksburg. Free admission — registration required via Quicket.',
    images: [
      {
        url: HEARTBEAT_HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Heartbeat Women's Conference at NBCFC",
      },
    ],
  },
};

const eventJsonLd = {
  ...getEventSchema({
    name: HEARTBEAT_EVENT.name,
    startDate: HEARTBEAT_EVENT.startDate,
    location: HEARTBEAT_VENUE,
    description: HEARTBEAT_EVENT.description,
    image: HEARTBEAT_HERO_IMAGE,
  }),
  endDate: HEARTBEAT_EVENT.endDate,
  isAccessibleForFree: true,
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  organizer: {
    '@type': 'Organization',
    name: 'New Beginnings Christian Family Church',
    url: 'https://www.nbcfc.co.za',
  },
};

export default function HeartbeatConferencePromoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(eventJsonLd) }}
      />
      <HeartbeatConferencePromo />
    </>
  );
}
