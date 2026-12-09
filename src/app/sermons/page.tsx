// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Sermons from '../../views/Sermons/Sermons';
import { getLatestSermonVideoInput } from '../lib/latest-sermon-schema';
import { getVideoObjectSchema, serializeJsonLd } from '../lib/structured-data';
import { getCuratedSermons, youtubeIdFromUrl } from '../../lib/sermon-catalogue';

const SITE_URL = 'https://www.nbcfc.co.za';

const newest = getCuratedSermons()[0];
const newestVideoId = newest ? youtubeIdFromUrl(newest.videoUrl) || newest.id : null;
const ogImage = newestVideoId
  ? `https://i.ytimg.com/vi/${newestVideoId}/maxresdefault.jpg`
  : undefined;

export const metadata: Metadata = {
  title: 'Sermons & Messages | New Beginnings Christian Family Church',
  description: 'Experience EPIC teaching and powerful messages that will transform your life.',
  alternates: { canonical: `${SITE_URL}/sermons` },
  openGraph: {
    type: 'video.other',
    title: 'Sermons & Messages | New Beginnings Christian Family Church',
    description:
      'Experience EPIC teaching and powerful messages that will transform your life.',
    url: `${SITE_URL}/sermons`,
    ...(ogImage ? { images: [{ url: ogImage, width: 1280, height: 720 }] } : {}),
  },
  twitter: ogImage
    ? {
        card: 'summary_large_image',
        title: 'Sermons & Messages | New Beginnings Christian Family Church',
        description:
          'Experience EPIC teaching and powerful messages that will transform your life.',
        images: [ogImage],
      }
    : undefined,
};

export default async function SermonsPage() {
  const latestVideo = await getLatestSermonVideoInput();
  const videoSchema = latestVideo ? getVideoObjectSchema(latestVideo) : null;

  return (
    <>
      {videoSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(videoSchema) }}
        />
      ) : null}
      <Sermons />
    </>
  );
}
