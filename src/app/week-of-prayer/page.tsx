// Programmer by Thapza
import React from 'react';
import { Metadata } from 'next';
import WeekOfPrayerPage from '../../pages/WeekOfPrayerPage/WeekOfPrayerPage';

export const metadata: Metadata = {
  title: 'Week of Prayer — Zoom Links • NBCFC',
  description:
    'Week of Prayer (14–19 September 2026) — join Morning Prayer on Zoom, find the meeting ID, chat link, and the full week schedule.',
};

export default function WeekOfPrayerRoute() {
  return <WeekOfPrayerPage />;
}