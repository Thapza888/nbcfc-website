// Programmer by Thapza
import React from 'react';
import EventDetail from '../../../pages/Events/EventDetail';

type EventDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const resolvedParams = await params;
  return <EventDetail params={resolvedParams} />;
}
