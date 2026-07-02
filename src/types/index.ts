// Programmer by Thapza
// NBCFC TypeScript Type Definitions

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  description: string;
  videoUrl?: string;
  audioUrl?: string;
  thumbnail?: string;
  duration?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image?: string;
  category: 'service' | 'event' | 'meeting' | 'special';
}

export interface Ministry {
  id: string;
  name: string;
  description: string;
  leader: string;
  contact: string;
  image?: string;
  category: 'youth' | 'adults' | 'children' | 'seniors' | 'outreach';
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email: string;
  services: string[];
  image?: string;
}

export interface GivingOption {
  id: string;
  title: string;
  description: string;
  amount?: number;
  category: 'tithe' | 'offering' | 'missions' | 'building' | 'special';
}

export interface NBCFCTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface PageProps {
  params?: { [key: string]: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}
