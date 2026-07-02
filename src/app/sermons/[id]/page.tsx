// Programmer by Thapza
// Programmer by Thapza
import React from 'react';
import SermonDetail from '../../../pages/Sermons/SermonDetail';

type SermonDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function SermonDetailPage({ params }: SermonDetailPageProps) {
  const resolvedParams = await params;
  return <SermonDetail params={resolvedParams} />;
}
