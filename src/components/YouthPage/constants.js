const HERO_PUBLIC_ID = 'v1752497343/1E6A1283_q9gosr.webp';

/** Pre-transformed for sharp full-bleed hero (fill + dpr); loader leaves URL unchanged */
export const HERO_IMAGE = `https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:best,c_fill,g_auto:faces,w_1920,h_1200,dpr_auto/${HERO_PUBLIC_ID}`;

export const ABOUT_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634052792_1293419002810829_2471137089335118502_n_scgxh4.jpg';

/** 640×640 face crop — loader leaves pre-transformed URLs unchanged */
export const LEADERS_IMAGE =
  'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto:best,c_fill,g_auto,w_832,h_832/v1729328259/optimized_image_23_wjwobz.webp';

export const EXPERIENCE_WORSHIP_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/636030042_1294825929336803_8649256477691605068_n_dhwaxs.jpg';

/** Community bento — full frame (contain); loader leaves pre-transformed URL unchanged */
export const EXPERIENCE_COMMUNITY_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:best,c_limit,w_2400,dpr_auto/v1780566276/1E6A5669_kjgpvd.jpg';

/**
 * 418 Youth gallery — local files under /public/youth-gallery.
 *
 * Each slide ships a full image plus a 64px blur twin that fills the letterbox
 * behind `object-fit: contain` slides. The blur twin matters: the project loader
 * returns non-Cloudinary paths untouched, so a blurred FULL-SIZE file would drag
 * the whole gallery down on first paint. Both sizes are pre-scaled for the
 * 16:10 frame (2400x1500 max), so nothing is re-encoded at runtime.
 */
function galleryImage(n, alt) {
  const id = String(n).padStart(2, '0');
  return {
    src: `/youth-gallery/gallery-${id}.jpg`,
    blur: `/youth-gallery/gallery-${id}-blur.jpg`,
    alt,
  };
}

export const GALLERY_IMAGES = [
  galleryImage(1, 'NBCFC Sunday Celebration — congregation gathered in worship'),
  galleryImage(2, 'NBCFC Sunday Celebration — people worshipping together'),
  galleryImage(3, 'NBCFC Sunday Celebration — the church family in the main auditorium'),
  galleryImage(4, 'NBCFC Sunday Celebration — a full auditorium in praise'),
  galleryImage(5, 'NBCFC Sunday Celebration — worship during the Sunday service'),
  galleryImage(6, 'NBCFC Sunday Celebration — the congregation standing in worship'),
  galleryImage(7, 'NBCFC Sunday Celebration — hands raised in the service'),
  galleryImage(8, 'NBCFC Sunday Celebration — the church family at the Sunday service'),
  galleryImage(9, 'NBCFC Sunday Celebration — a worshipper during the service'),
  galleryImage(10, 'NBCFC Sunday Celebration — a member of the church family'),
  galleryImage(11, 'NBCFC Sunday Celebration — a person in worship'),
  galleryImage(12, 'NBCFC Sunday Celebration — a face from the congregation'),
  galleryImage(13, 'NBCFC Sunday Celebration — a worshipper at NBCFC'),
  galleryImage(14, 'NBCFC Sunday Celebration — a member of the congregation'),
];

/** Responsive `sizes` hints — let cloudinary-loader.js apply width/quality transforms */
export const YOUTH_IMAGE_SIZES = {
  hero: '(max-width: 480px) 1080px, (max-width: 767px) 1400px, (max-width: 1279px) 1600px, 1920px',
  about: '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px',
  avatar: '(max-width: 1023px) 352px, 416px',
  bentoLarge: '(max-width: 767px) 100vw, (max-width: 1023px) 100vw, 66vw',
  bentoSmall: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
  gallery: '(max-width: 767px) 100vw, (max-width: 1279px) 90vw, 1600px',
  galleryBlur: '320px',
};

export const BANKING = {
  reference: '418 Youth',
  accountName: 'NBCFC',
  bank: 'First National Bank',
  accountNumber: '62844306755',
  branchCode: '250-655',
};

export const PILLARS = [
  {
    num: '01',
    title: 'Encounter',
    titleLine2: 'God',
    text: "Experience God's presence in a real, tangible way through powerful worship and prayer.",
  },
  {
    num: '02',
    title: 'Live in',
    titleLine2: 'Freedom',
    text: 'Break chains, overcome struggles, and live in the total freedom Jesus paid for on the cross.',
  },
  {
    num: '03',
    title: 'Discover',
    titleLine2: 'Purpose',
    text: 'Find your unique identity, spiritual gifts, and the specific plan God has designed for you.',
  },
  {
    num: '04',
    title: 'Make a',
    titleLine2: 'Difference',
    text: 'Step up as a leader in your school and community to make a lasting impact.',
  },
];

export const SOCIAL_LINKS = [
  { label: '418 Youth on Instagram', href: 'https://www.instagram.com/418yth/', icon: 'instagram' },
  { label: 'NBCFC on YouTube', href: 'https://www.youtube.com/@NewBeginningsCFC', icon: 'youtube' },
  { label: '418 Youth on Threads', href: 'https://www.threads.com/@418yth', icon: 'threads' },
];
