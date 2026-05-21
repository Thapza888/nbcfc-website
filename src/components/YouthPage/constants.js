export const HERO_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773305383/581991209_1222695866549810_4158613758572962893_n_ahly7o.jpg';

export const ABOUT_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634052792_1293419002810829_2471137089335118502_n_scgxh4.jpg';

/** 640×640 face crop — loader leaves pre-transformed URLs unchanged */
export const LEADERS_IMAGE =
  'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto:best,c_fill,g_auto,w_640,h_640/v1729328259/optimized_image_23_wjwobz.webp';

export const EXPERIENCE_WORSHIP_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/636030042_1294825929336803_8649256477691605068_n_dhwaxs.jpg';

export const EXPERIENCE_COMMUNITY_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1772721311/634052974_1293418992810830_1565594234861054047_n_a9gcz0.jpg';

/** Sharp gallery delivery — loader leaves pre-transformed URLs unchanged */
const GALLERY_CDN =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:best,c_limit,w_2400,dpr_auto';

function galleryImage(publicId, alt) {
  return { src: `${GALLERY_CDN}/${publicId}`, alt };
}

/** 418 Youth gallery — full frame (no crop); object-fit set in Youth.css */
export const GALLERY_IMAGES = [
  galleryImage(
    'v1772721311/634862106_1293418779477518_2585440309008190660_n_yfltfs.jpg',
    '418 Youth group moment 1'
  ),
  galleryImage(
    'v1772721311/634052974_1293418992810830_1565594234861054047_n_a9gcz0.jpg',
    '418 Youth group moment 2'
  ),
  galleryImage(
    'v1772721311/634053035_1293419146144148_9215429311559723250_n_zpjxvp.jpg',
    '418 Youth group moment 3'
  ),
  galleryImage(
    'v1772721310/634639118_1293418866144176_2642423778736645335_n_vcuing.jpg',
    '418 Youth group moment 4'
  ),
  galleryImage(
    'v1772721305/634844647_1293418796144183_9165784866037082235_n_c4vwjq.jpg',
    '418 Youth group moment 5'
  ),
  galleryImage(
    'v1772721294/634258756_1293419119477484_1140368694189058457_n_ba9bkn.jpg',
    '418 Youth group moment 6'
  ),
  galleryImage(
    'v1772721284/634356372_1293419126144150_5790577281878304082_n_f9vyq3.jpg',
    '418 Youth group moment 7'
  ),
];

/** Responsive `sizes` hints — let cloudinary-loader.js apply width/quality transforms */
export const YOUTH_IMAGE_SIZES = {
  hero: '100vw',
  about: '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px',
  avatar: '160px',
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
