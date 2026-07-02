// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import Sermons from '../../pages/Sermons/Sermons';
import { getLatestSermonVideoInput } from '../lib/latest-sermon-schema';
import { getVideoObjectSchema, serializeJsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  title: 'Sermons • NBCFC',
  description: 'Experience EPIC teaching and powerful messages that will transform your life.',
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
