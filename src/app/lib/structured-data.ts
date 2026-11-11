import { events as allEvents } from '../../data/events';

const SITE_URL = 'https://www.nbcfc.co.za';
const CHURCH_NAME = 'New Beginnings Christian Family Church';
const CHURCH_ADDRESS = '5 Huckleberry Road, Freeway Park, Boksburg';

export type VideoSchemaInput = {
  title: string;
  description: string;
  thumbnailUrl: string;
  embedUrl: string;
  uploadDate?: string;
};

export type EventSchemaInput = {
  name: string;
  startDate: string;
  location: string;
  description: string;
  image: string;
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: CHURCH_NAME,
    url: SITE_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CHURCH_ADDRESS,
      addressLocality: 'Boksburg',
      addressCountry: 'ZA',
    },
    openingHours: 'Su 08:30-11:00,17:00-18:30',
  };
}

export function getVideoObjectSchema(video: VideoSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    embedUrl: video.embedUrl,
    ...(video.uploadDate ? { uploadDate: video.uploadDate } : {}),
  };
}

export function getEventSchema(event: EventSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    startDate: event.startDate,
    location: {
      '@type': 'Place',
      name: CHURCH_NAME,
      address: {
        '@type': 'PostalAddress',
        streetAddress: event.location,
        addressLocality: 'Boksburg',
        addressCountry: 'ZA',
      },
    },
    description: event.description,
    image: event.image,
  };
}

/** Combine event date + first listed time into ISO 8601 (SAST). */
export function eventDateToStartIso(date: string, time?: string): string {
  const match = (time || '').match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  let hours = 10;
  let minutes = 0;
  if (match) {
    hours = parseInt(match[1], 10);
    minutes = parseInt(match[2], 10);
    const meridiem = match[3].toUpperCase();
    if (meridiem === 'PM' && hours !== 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;
  }
  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  return `${date}T${hh}:${mm}:00+02:00`;
}

type EventRecord = (typeof allEvents)[number];

/**
 * `allEvents` is typed `any` because `dedupeById` lives in an untyped JS module,
 * so the filter callback needs an explicit shape or it trips noImplicitAny.
 */
type EventLike = { hidden?: boolean; date?: string } | null | undefined;

export function getUpcomingEvents(): EventRecord[] {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return allEvents.filter((ev: EventLike) => {
    if (ev?.hidden) return false;
    if (!ev?.date) return false;
    const eventDate = new Date(ev.date);
    if (Number.isNaN(eventDate.getTime())) return false;
    return eventDate >= startOfToday;
  });
}

export function eventRecordToSchemaInput(ev: EventRecord): EventSchemaInput {
  return {
    name: ev.name,
    startDate: eventDateToStartIso(ev.date, ev.timeShort || ev.time),
    location: ev.location || CHURCH_ADDRESS,
    description: ev.description || ev.name,
    image: ev.image,
  };
}

export function getUpcomingEventSchemas() {
  return getUpcomingEvents().map((ev) => getEventSchema(eventRecordToSchemaInput(ev)));
}

export function toJsonLdGraph(schemas: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': schemas.map((schema) => {
      const { '@context': _context, ...rest } = schema;
      return rest;
    }),
  };
}
