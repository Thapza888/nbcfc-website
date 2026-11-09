// Programmer by Thapza
import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SermonDetail from '../../../pages/Sermons/SermonDetail';
import {
  getCuratedSermons,
  displayTitle,
  formatSermonDate,
  youtubeIdFromUrl,
} from '../../../lib/sermon-catalogue';
import { getVideoObjectSchema, serializeJsonLd } from '../../lib/structured-data';

const SITE_URL = 'https://www.nbcfc.co.za';

type SermonDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getCuratedSermons().map((sermon) => ({ id: sermon.id }));
}

export async function generateMetadata({ params }: SermonDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const sermon = getCuratedSermons().find((entry) => entry.id === id);

  if (!sermon) {
    return { title: 'Sermon Not Found • NBCFC' };
  }

  const videoId = youtubeIdFromUrl(sermon.videoUrl) || sermon.id;
  const title = displayTitle(sermon.title, sermon.speaker);
  const canonical = `${SITE_URL}/sermons/${sermon.id}`;
  // Draft copy — flagged for owner approval (DESIGN.md §12.7).
  const description = `${title} — ${sermon.speaker}, ${formatSermonDate(sermon.date)}. Watch the full message from New Beginnings Christian Family Church.`;
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return {
    title: `${title} • NBCFC`,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'video.other',
      title,
      description,
      url: canonical,
      images: [{ url: thumbnail, width: 1280, height: 720 }],
      videos: [{ url: `https://www.youtube.com/watch?v=${videoId}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [thumbnail],
    },
  };
}

export default async function SermonDetailPage({ params }: SermonDetailPageProps) {
  const { id } = await params;
  const catalogue = getCuratedSermons();
  const sermon = catalogue.find((entry) => entry.id === id);

  if (!sermon) notFound();

  const videoId = youtubeIdFromUrl(sermon.videoUrl) || sermon.id;
  const canonical = `${SITE_URL}/sermons/${sermon.id}`;
  const related = catalogue.filter((entry) => entry.id !== sermon.id).slice(0, 3);

  const videoSchema = getVideoObjectSchema({
    title: displayTitle(sermon.title, sermon.speaker),
    description: `${displayTitle(sermon.title, sermon.speaker)} — ${sermon.speaker}, ${formatSermonDate(sermon.date)}.`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    uploadDate: `${sermon.date}T10:00:00+02:00`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({ ...videoSchema, mainEntityOfPage: canonical }),
        }}
      />
      <SermonDetail sermon={sermon} related={related} />
    </>
  );
}
