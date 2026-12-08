// Programmer by Thapza
// NBCFC Events – aligned with Squarespace /events and Elevation-level structure

import { getNthSunday, getBaptismServiceTimesLabel, getBaptismSunday, isBaptismPaused } from '../lib/baptismDate';

export const EVENT_CATEGORIES = [
  { id: 'all', label: 'All Events' },
  { id: '418-youth', label: '418 Youth' },
  { id: 'nbcfc-kids', label: 'NBCFC Kids' },
  { id: 'growth-track', label: 'Growth Track' },
  { id: 'services', label: 'Services' },
];

// Shared fallback image for events without a custom graphic
const FALLBACK_IMAGE =
  'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';

// Hand-maintained events. Recurring monthly events are generated below and
// appended, so they never need to be typed in here.
const staticEvents = [
  {
    id: '418-youth-nights-2026-05-08',
    name: '418 Youth Nights',
    slug: '418-youth-nights-2026-05-08',
    date: '2026-05-08',
    time: '7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: '418-youth',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/youth',
    description:
      'Join us for 418 Youth Nights — a powerful night for teens (ages 12–18) to encounter God, build friendships, and have fun together.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1777894441/f55f0fb9-9c05-43be-9878-45d2dded3e90_hg8pta.jpg',
  },
  {
    id: 'ascension-day-service-2026-05-14',
    name: 'Ascension Day Service',
    slug: 'ascension-day-service-2026-05-14',
    date: '2026-05-14',
    time: '7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/visit',
    description:
      "Join us for our Ascension Day service: a time of worship and reflection as we remember Christ's ascension. All are welcome.",
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1778067854/WhatsApp_Image_2026-05-05_at_11.46.40_x9zciv.jpg',
  },
  {
    id: 'child-dedication-2026-05-17',
    name: 'Child Dedication',
    slug: 'child-dedication-2026-05-17',
    date: '2026-05-17',
    time: '8:30 AM & 10:30 AM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'nbcfc-kids',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3546991',
    linkHref: '/kids',
    description:
      'Celebrate this meaningful step for your family. Child dedication is for ages 0–12; join us for 8:30 AM or 10:30 AM services.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1777894539/child_dedication_17-05-26_fb_nrvdkw.jpg',
  },
  {
    id: '418-youth-nights-2026-05-22',
    name: '418 Youth Nights',
    slug: '418-youth-nights-2026-05-22',
    date: '2026-05-22',
    time: '7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: '418-youth',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/youth',
    description:
      '418 Youth Nights for ages 12–18 — encounter God, build friendships, and have fun together. Thursday 22 May at 7:00 PM.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779271271/WhatsApp_Image_2026-05-20_at_10.42.26_cr6dof.jpg',
  },
  {
    id: 'baptism-sunday-2026-05-24',
    name: 'Baptism Sunday',
    slug: 'baptism-sunday-2026-05-24',
    date: '2026-05-24',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3418822',
    linkHref: '/baptism',
    description:
      'Take your next step in faith with water baptism — a public declaration of your trust in Jesus. Join us Sunday 24 May 2026 at 8:30 AM, 10:30 AM, or 5:00 PM.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1779182708/WhatsApp_Image_2026-04-30_at_14.56.41_khnajr.jpg',
  },
  {
    id: 'pentecost-sunday-revival-2026-05-24',
    name: 'Pentecost Sunday Revival Service',
    slug: 'pentecost-sunday-revival-2026-05-24',
    date: '2026-05-24',
    time: '5:00 PM',
    timeShort: '5:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/visit',
    description:
      'Join us for Pentecost Sunday Revival Service — an evening of worship and the Holy Spirit. Sunday 24 May at 5:00 PM at NBCFC.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779271266/WhatsApp_Image_2026-05-20_at_10.42.27_udzlc1.jpg',
  },
  {
    id: 'growth-track-june-2026',
    name: 'Growth Track',
    slug: 'growth-track-june-2026',
    date: '2026-06-07',
    endDate: '2026-06-21',
    dateRangeLabel: '7–21 Jun',
    dateDisplay: 'Sun 7, 14 & 21 Jun 2026',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Join us for Growth Track this June — three Sundays at NBCFC. 7 June: Become a Member · 14 June: Discover Your Design · 21 June: Join a Team. Services at 8:30 AM, 10:30 AM, and 5:00 PM.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1781784695/WhatsApp_Image_2026-06-18_at_11.42.19_unmx6g.jpg',
  },
  {
    id: 'beyond-conference-2026-06-30',
    name: 'Beyond Conference',
    slug: 'beyond-conference-2026-06-30',
    date: '2026-06-30',
    time: 'Tue–Thu 7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/promo',
    description:
      'Three evenings at NBCFC — 30 June to 2 July 2026, every night at 7:00 PM. Free admission. Everyone is welcome; bring a friend and come expecting God to move.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1780387005/beyond_conference_fb_design_nmqaej.jpg',
  },
  {
    id: 'beyond-kids-conference-2026-06-30',
    name: 'Beyond Kids Conference',
    slug: 'beyond-kids-conference-2026-06-30',
    date: '2026-06-30',
    time: 'Tue–Thu 7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'nbcfc-kids',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://www.quicket.co.za/events/378276-beyond-kids-conference/#/',
    linkHref: '/promo',
    description:
      'Beyond Kids Conference — 30 June to 2 July 2026 during the main Beyond Conference evenings. Ages 3 and up. R100 per child; registration covers all three nights. Fun programme for kids while parents attend the evening sessions.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1781075281/PR_BYEOND_KIDS_CONFERENCE_qfbqqp.jpg',
  },
  {
    id: 'beyond-youth-conference-2026-07-03',
    name: 'Beyond Youth Conference',
    slug: 'beyond-youth-conference-2026-07-03',
    date: '2026-07-03',
    time: '2:00 PM · 7:00 PM',
    timeShort: '2:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: '418-youth',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://www.quicket.co.za/events/376600-beyond-youth-conference#/',
    linkHref: '/promo',
    description:
      '418 YTH presents Beyond Youth Conference — Friday 3 July 2026 for ages 12–18. Choose the 2:00 PM or 7:00 PM session. R100 per person. With Pastor Kabelo Mabalane (guest), Pastor Nicky van der Westhuizen, and Pastor Tshepiso Malahlela.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779802896/New_Beyond_Conference_FEED_ad_hlw4cj.jpg',
  },
  {
    id: 'growth-track-step-3-2026-07-19',
    name: 'Growth Track - Step 3',
    slug: 'growth-track-step-3-2026-07-19',
    date: '2026-07-19',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Register Now',
    registerUrl: '/growth-track',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 3 - join a team and take your next step. Register online and join us at NBCFC.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1784205703/GROWTH_TRACK_FB_19-07-26_xiofo9.jpg',
  },
  {
    id: 'small-group-leaders-training-2026-07-19',
    name: 'Small Group Leaders Meeting Training',
    slug: 'small-group-leaders-training-2026-07-19',
    date: '2026-07-19',
    time: '10:30 AM – 12:00 PM',
    timeShort: '10:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3742192',
    linkHref: '',
    description:
      'Small Group Leaders Meeting Training — Sunday 19 July 2026 from 10:30 AM to 12:00 PM at NBCFC. Equip yourself to lead a small group effectively.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1784205819/SMALL_GROUP_leaders_fb__rekioc.png',
  },
  {
    id: 'baptism-sunday-2026-07-26',
    name: 'Baptism Sunday',
    slug: 'baptism-sunday-2026-07-26',
    date: '2026-07-26',
    time: '10:30 AM – 4:30 PM',
    timeShort: '10:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/baptism',
    description:
      'Take your next step in faith with water baptism. Join us Sunday 26 July 2026 from 10:30 AM to 4:30 PM at NBCFC.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1784619904/BAPTISM_SUNDAY_AD_FB_qglsbq.jpg',
  },
  {
    id: 'baptism-sunday-2026-08-23',
    name: 'Baptism Sunday',
    slug: 'baptism-sunday-2026-08-23',
    date: '2026-08-23',
    time: '10:30 AM – 4:30 PM',
    timeShort: '10:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/baptism',
    description:
      'Take your next step in faith with water baptism. Join us Sunday 23 August 2026 from 10:30 AM to 4:30 PM at NBCFC.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1787041074/BAPTISM_23-08-26_FB_-_text_removed_wnvzwi.jpg',
  },
  {
    id: 'heartbeat-womens-conference-2026-08-28',
    name: "Heartbeat Women's Conference",
    slug: 'heartbeat-womens-conference-2026-08-28',
    date: '2026-08-28',
    time: 'Fri 7:00 PM · Sat 9:00 AM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: 'https://www.nbcfc.co.za/heartbeat-conference-promo',
    description:
      "Two-day women's conference: Friday 28 and Saturday 29 August 2026. Friday 7:00 PM and Saturday 9:00 AM. With Pastor Lillian van der Westhuizen (host) and guest speaker Dr. Pearl Kupe. All women welcome.",
    image: '/HEARTBEAT_clean.jpg',
  },
  {
    id: 'growth-track-step-1-2026-08-02',
    name: 'Growth Track - Step 1',
    slug: 'growth-track-step-1-2026-08-02',
    date: '2026-08-02',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn More',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 1 - become a member and take your next step at NBCFC. Services at 8:30 AM, 10:30 AM, and 5:00 PM.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1785147595/WhatsApp_Image_2026-07-23_at_14.57.07_ilom83.jpg',
  },
  {
    id: 'communion-sunday-2026-08-02',
    name: 'Communion Sunday',
    slug: 'communion-sunday-2026-08-02',
    date: '2026-08-02',
    time: '8:30 AM \u00B7 10:30 AM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/visit',
    description:
      'Join us for Communion Sunday on 2 August 2026 at 8:30 AM and 10:30 AM at NBCFC. A special time of worship and communion together.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1785404034/WhatsApp_Image_2026-07-30_at_09.30.29_zkfyut.jpg',
  },
  {
    id: '418-tribes-2026-07-31',
    name: '418 Tribes',
    slug: '418-tribes-2026-07-31',
    date: '2026-07-31',
    time: '7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: '418-youth',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/youth',
    description:
      'Join us for 418 Tribes on Friday 31 July 2026 at 7:00 PM at NBCFC. A powerful night of worship and community for the youth.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1785404034/WhatsApp_Image_2026-07-30_at_09.30.28_expl5u.jpg',
  },
  {
    id: 'revival-service-2026-08-02',
    name: 'Revival Service',
    slug: 'revival-service-2026-08-02',
    date: '2026-08-02',
    time: '5:00 PM',
    timeShort: '5:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/visit',
    description:
      'Join us for Revival Service on Sunday 2 August 2026 at 5:00 PM at NBCFC. Come expecting a powerful time of worship and the Holy Spirit.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1785404034/WhatsApp_Image_2026-07-30_at_09.30.30_ahka7l.jpg',
  },
  {
    id: 'worship-night-2026-08-09',
    name: 'Worship Night',
    slug: 'worship-night-2026-08-09',
    date: '2026-08-09',
    time: '5:00 PM',
    timeShort: '5:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/visit',
    description:
      'Join us for a powerful Worship Night on Sunday 9 August 2026 at 5:00 PM at NBCFC. A dedicated evening of praise, worship, and encountering the presence of God.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1786018123/Worship_Night_Invite_opaaey.jpg',
  },
  {
    id: 'growth-track-step-3-2026-08-16',
    name: 'Growth Track - Step 3',
    slug: 'growth-track-step-3-2026-08-16',
    date: '2026-08-16',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn More',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 3 - Join a Team. Take your next step and find your place to serve at NBCFC. Sunday 16 August 2026 at 8:30 AM, 10:30 AM, and 5:00 PM at NBCFC.',
    image:
      'https://res.cloudinary.com/dzqygyvhx/image/upload/v1785147595/WhatsApp_Image_2026-07-23_at_14.57.07_ilom83.jpg',
  },
  {
    id: 'kids-con-2026-08-28',
    name: 'Kids Conference - I Am Loved',
    slug: 'kids-con-2026-08-28',
    date: '2026-08-28',
    endDate: '2026-08-29',
    dateRangeLabel: '28–29 Aug',
    dateDisplay: 'Friday 28 Aug 7pm – 9pm & Saturday 29 Aug 9am – 12pm',
    time: '7:00 PM / 9:00 AM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'nbcfc-kids',
    badge: 'in-person',
    ctaText: 'Get Tickets',
    registerUrl: 'https://www.quicket.co.za/events/387909-heartbeat-kids-conference/?ref=events-list#/',
    linkHref: '/kids',
    altFull: true,
    description:
      'Kids Conference - I Am Loved is a two-day conference for all kids ages 3-12! A fun-filled weekend designed to help every child encounter God\u2019s love, make new friends, and grow in their faith through worship, games, and age-appropriate teaching. Friday 28 August 2026, 7:00 PM - 9:00 PM & Saturday 29 August 2026, 9:00 AM - 12:00 PM at NBCFC, 5 Huckleberry Road, Freeway Park, Boksburg. Tickets are R100 per child \u2014 secure your child\u2019s spot online via Quicket.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1786449059/kids_con_ad_fb_sqkvvb.jpg',
  },
  {
    id: '418-youth-nights-2026-08-21',
    name: '418 Youth Nights',
    slug: '418-youth-nights-2026-08-21',
    date: '2026-08-21',
    time: '7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: '418-youth',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/youth',
    description:
      'Join us for 418 Youth Nights — a powerful night for teens (ages 12–18) to encounter God, build friendships, and have fun together. Friday 21 August 2026 at 7:00 PM at NBCFC.',
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1787041079/418_ad_21-08-26_fb_-_text_removed_m5gvsv.jpg',
  },
  {
    id: '418-youth-nights-2026-09-04',
    name: '418 Youth Nights',
    slug: '418-youth-nights-2026-09-04',
    date: '2026-09-04',
    time: '7:00 PM',
    timeShort: '7:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: '418-youth',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/youth',
    description:
      'No Youth on 28 August due to the Heartbeat Women\u2019s Conference. We resume Friday 4 September 2026 at 7:00 PM at NBCFC \u2014 see you there, 418!',
    image:
      '/418-ad-04-09-26-cleaned-v2.jpg',
  },
  {
    id: 'growth-track-become-member-2026-09-06',
    name: 'Growth Track — Become a Member',
    slug: 'growth-track-become-member-2026-09-06',
    date: '2026-09-06',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track — Become a Member. Join us Sunday 6 September 2026 at 8:30 AM, 10:30 AM, or 5:00 PM to take your next step and become a member at NBCFC.',
    image: '/growth-track-members-sept.jpg',
  },
  {
    id: 'growth-track-step-2-2026-09-13',
    name: 'Growth Track — Step 2: Discover Your Design',
    slug: 'growth-track-step-2-2026-09-13',
    date: '2026-09-13',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 2 — Discover Your Design. Join us Sunday 13 September 2026 at 8:30 AM, 10:30 AM, or 5:00 PM as we discover how God has wired you for purpose.',
    image: 'https://res.cloudinary.com/dsl64np2w/image/upload/f_auto,c_limit,w_1080,q_auto:good/GT_STEP_2_FB_ivakj8',
  },
  {
    id: 'growth-track-step-3-2026-09-20',
    name: 'Growth Track — Step 3: Join a Team',
    slug: 'growth-track-step-3-2026-09-20',
    date: '2026-09-20',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 3 — Join a Team. Join us Sunday 20 September 2026 at 8:30 AM, 10:30 AM, or 5:00 PM as we help you find your place to serve at NBCFC.',
    image:
      'https://res.cloudinary.com/dsl64np2w/image/upload/v1789375831/GT_STEP_3_20-09-26_fb_kpq98q.jpg',
  },
  {
    id: 'small-groups-leaders-training-2026-09-27',
    name: 'Small Groups Leaders Training',
    slug: 'small-groups-leaders-training-2026-09-27',
    date: '2026-09-27',
    time: '8:30 AM & 10:30 AM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3742192',
    linkHref: '',
    description:
      'Small Groups Leaders Training — Sunday 27 September 2026 during both services (8:30 AM & 10:30 AM) at NBCFC. Equip yourself to lead a small group effectively.',
    image: '/small-groups-card-4x3.jpg',
  },
  {
    id: 'baptism-sunday-2026-09-27',
    name: 'Baptism Sunday',
    slug: 'baptism-sunday-2026-09-27',
    date: '2026-09-27',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/baptism',
    description:
      'Take the next step in your faith journey. Baptism Sunday — 27 September 2026 at 8:30 AM, 10:30 AM and 5:00 PM. Sign up on site.',
    image: '/baptism-card-4x3.jpg',
  },
  {
    id: 'baptism-sunday-2026-11-22',
    name: 'Baptism Sunday',
    slug: 'baptism-sunday-2026-11-22',
    date: '2026-11-22',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Sign up',
    registerUrl: '',
    linkHref: '/baptism',
    description:
      'Take the next step in your faith journey. Join us Sunday 22 November 2026 at 8:30 AM, 10:30 AM or 5:00 PM. Sign up at nbcfc.co.za.',
    image: '/baptism-card-22-nov-2026-4x3.jpg',
  },
  {
    id: 'sbi-open-day-2026-10-24',
    name: 'SBI Open Day',
    slug: 'sbi-open-day-2026-10-24',
    date: '2026-10-24',
    time: '10:00 AM – 2:00 PM',
    timeShort: '10:00 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://form.jotform.com/262283975897075',
    linkHref: '',
    description:
      'SBI Open Day — Saturday 24 October 2026 from 10:00 AM to 2:00 PM at NBCFC. Come explore the Supernatural Bible Institute and discover what your next season of study could look like.',
    image: '/sbi-open-day-card-4x3.jpg',
  },
  {
    id: 'weekend-of-hope-2026-10-02',
    name: 'Weekend of Hope',
    slug: 'weekend-of-hope-2026-10-02',
    date: '2026-10-02',
    endDate: '2026-10-04',
    dateRangeLabel: '2–4 Oct',
    dateDisplay: 'Friday 2 – Sunday 4 Oct 2026',
    time: 'Fri 6:30 PM · Sun 8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '6:30 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/visit',
    description:
      'Weekend of Hope — Friday 2 to Sunday 4 October 2026 at NBCFC. Friday 6:30 PM: 418 Youth (ages 12–18). Sunday: Sunday Service and NBCFC Kidz (ages 3–12) with games, fun activities, praise and worship at 8:30 AM, 10:30 AM and 5:00 PM. The Sunday 5 PM gathering features guest speaker Pastor Kabelo Mabalane.',
    image: '/weekend-of-hope-sunday-5pm-card-4x3.jpg',
  },
  {
    id: 'growth-track-step-1-2026-10-04',
    name: 'Growth Track — Step 1: Become a Member',
    slug: 'growth-track-step-1-2026-10-04',
    date: '2026-10-04',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 1 — Become a Member. Join us Sunday 04 October 2026 at 8:30 AM, 10:30 AM, or 5:00 PM to take your next step and become a member at NBCFC. Sign up at nbcfc.co.za.',
    image: '/growth-track-step-1-oct-2026-card-4x3.jpg',
  },
  {
    id: 'growth-track-step-2-2026-10-11',
    name: 'Growth Track — Step 2: Discover Your Design',
    slug: 'growth-track-step-2-2026-10-11',
    date: '2026-10-11',
    dateDisplay: 'Sunday 11 Oct 2026',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Register Now',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3397083',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 2 — Discover Your Design. Join us Sunday 11 October 2026 at 8:30 AM, 10:30 AM, or 5:00 PM. Take the Motivational Gifts Test and discover the unique gifts God has placed within you.',
    image: '/growth-track-step-2-oct-2026-card-4x3.jpg',
  },
  {
    id: 'growth-track-step-3-2026-10-18',
    name: 'Growth Track — Step 3: Join a Team',
    slug: 'growth-track-step-3-2026-10-18',
    date: '2026-10-18',
    dateDisplay: 'Sunday 18 Oct 2026',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Register Now',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3397085',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 3: Join a Team. Join us Sunday 18 October 2026 at 8:30 AM, 10:30 AM, or 5:00 PM. Come and see the teams that keep NBCFC running, then join the one that fits how God made you.',
    image: '/growth-track-step-3-oct-2026-card-4x3.jpg',
  },
  {
    id: 'growth-track-step-1-2026-11-01',
    name: 'Growth Track — Step 1: Become a Member',
    slug: 'growth-track-step-1-2026-11-01',
    date: '2026-11-01',
    dateDisplay: 'Sunday 1 Nov 2026',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 1 — Become a Member. Join us Sunday 1 November 2026 at 8:30 AM, 10:30 AM, or 5:00 PM to take your next step and become a member at NBCFC. Sign up at nbcfc.co.za.',
    image: '/growth-track-step-1-01-nov-2026-4x3.jpg',
  },
  {
    // November cycle. Growth Track runs on the first three Sundays of the month
    // (Sep: 6/13/20, Oct: 4/11/18), so with Step 1 on 1 Nov the next two fall on
    // 8 and 15 Nov. The official posters (GT STEP 2 08-11-26, GT STEP 3 15-11-26)
    // confirm both dates; the card art below is cropped from them.
    id: 'growth-track-step-2-2026-11-08',
    name: 'Growth Track — Step 2: Discover Your Design',
    slug: 'growth-track-step-2-2026-11-08',
    date: '2026-11-08',
    dateDisplay: 'Sunday 8 Nov 2026',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 2 — Discover Your Design. Join us Sunday 8 November 2026 at 8:30 AM, 10:30 AM, or 5:00 PM. Take the Motivational Gifts Test and discover the unique gifts God has placed within you.',
    image: '/growth-track-step-2-08-nov-2026-4x3.jpg',
  },
  {
    id: 'growth-track-step-3-2026-11-15',
    name: 'Growth Track — Step 3: Join a Team',
    slug: 'growth-track-step-3-2026-11-15',
    date: '2026-11-15',
    dateDisplay: 'Sunday 15 Nov 2026',
    time: '8:30 AM · 10:30 AM · 5:00 PM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track Step 3: Join a Team. Join us Sunday 15 November 2026 at 8:30 AM, 10:30 AM, or 5:00 PM. Come and see the teams that keep NBCFC running, then join the one that fits how God made you.',
    image: '/growth-track-step-3-15-nov-2026-4x3.jpg',
  },
  {
    id: 'child-dedication-2026-10-18',
    name: 'Child Dedication',
    slug: 'child-dedication-2026-10-18',
    date: '2026-10-18',
    dateDisplay: 'Sunday 18 Oct 2026',
    time: '8:30 AM · 10:30 AM',
    timeShort: '8:30 AM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'nbcfc-kids',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3657305',
    linkHref: '',
    description:
      'Child Dedication — Sunday 18 October 2026 at 8:30 AM and 10:30 AM at NBCFC. A special milestone where parents publicly commit to raising their child in God’s ways, with our pastors praying a blessing over your family. For children aged 0–12 years.',
    // Cloudinary crops the portrait original to the card’s 4:3 box on the
    // subject (g_auto) so faces stay in frame instead of being centre-cut.
  image: '/child-dedication-card-4x3.jpg',
  },
  {
    id: 'weekend-of-hope-418-youth',
    name: 'Weekend of Hope · 418 Youth',
    slug: 'weekend-of-hope-418-youth',
    date: '2026-10-02',
    dateDisplay: 'Friday 2 Oct 2026',
    time: '6:30 PM',
    timeShort: '6:30 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: '418-youth',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/youth',
    description:
      'Weekend of Hope kicks off with 418 Youth on Friday 2 October at 6:30 PM — for ages 12–18. Bring a friend and come expectant.',
    image: '/weekend-of-hope-418-youth-card-4x3.jpg',
  },
  {
    // Two dates, one outreach: the packing night and the hand-over day. The
    // event is dated on the outreach day because that is what the public is
    // registering to attend; the packing night is named in the description so
    // nobody turns up on the wrong Saturday. Church Center publishes no time
    // for the outreach itself, so the card shows the date only.
    id: 'operation-giving-hope-2026-12-05',
    name: 'Operation Giving Hope',
    slug: 'operation-giving-hope-2026-12-05',
    date: '2026-12-05',
    dateDisplay: 'Saturday 5 Dec 2026',
    time: '',
    timeShort: '',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Register Now',
    registerUrl: 'https://nbcfc.churchcenter.com/registrations/events/3990373',
    linkHref: '',
    description:
      'Operation Giving Hope is our Christmas outreach to children in the community — each child receives a gift set of a toy and sweet treats, packed by hand and prayed over by the team. This year’s goal is 100 children. Packing night is Wednesday 2 December 2026 at 7:00 PM; the outreach day is Saturday 5 December 2026. Registration is free and open now.',
    image: '/operation-giving-hope-2026-4x3.jpg',
  },
  {
    // Step 1 (6 Dec) and Steps 2-3 (13 Dec) now carry real flyer art that
    // Thapza supplied. Each poster is 4:5, so the card file is a 4:3 letterbox
    // of the whole design — the flyer centred on its own ground colour, nothing
    // cropped — because the card frames images with `object-fit: cover`. The
    // remaining steps use the designed typographic panel (see
    // public/growth-track-*.jpg) where no flyer exists. Dates and step labels
    // come from the December key dates Thapza supplied. The descriptions state
    // only what is known.
    id: 'growth-track-step-1-2026-12-06',
    name: 'Growth Track — Step 1',
    slug: 'growth-track-step-1-2026-12-06',
    date: '2026-12-06',
    dateDisplay: 'Sunday 6 Dec 2026',
    time: '',
    timeShort: '',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Growth Track is where you get connected at NBCFC. Step 1 runs on Sunday 6 December 2026.',
    alt: 'Growth Track Step 1 — Sunday 6 December 2026 at NBCFC',
    image: '/growth-track-step-1-06-dec-2026-4x3.jpg',
  },
  {
    // Steps 2 and 3 run as one session in December, which is why they share a
    // date here; the Key Dates strip collapses to this same single block.
    id: 'growth-track-step-2-3-2026-12-13',
    name: 'Growth Track — Step 2-3',
    slug: 'growth-track-step-2-3-2026-12-13',
    date: '2026-12-13',
    dateDisplay: 'Sunday 13 Dec 2026',
    time: '',
    timeShort: '',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'growth-track',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '/growth-track',
    description:
      'Steps 2 and 3 of Growth Track run together on Sunday 13 December 2026.',
    alt: 'Growth Track Steps 2 and 3 — Sunday 13 December 2026 at NBCFC',
    image: '/growth-track-step-2-3-13-dec-2026-4x3.jpg',
  },
  {
    // Carols By Candlelight — a one-off Christmas-season evening service. Date
    // and time as supplied by Thapza: Thursday 24 December 2026, 6:00 PM. It is
    // a real entry in this array, so it shows in Upcoming Events AND in Key
    // Dates by itself — the strip derives its rows from `events` (Events.jsx).
    // That is why there is no matching entry in december2026Calendar: adding one
    // would be deduped, and if the titles ever drifted it would double the row.
    id: 'carols-by-candlelight-2026-12-24',
    name: 'Carols By Candlelight',
    slug: 'carols-by-candlelight-2026-12-24',
    date: '2026-12-24',
    dateDisplay: 'Thursday 24 Dec 2026',
    time: '6:00 PM',
    timeShort: '6:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Learn more',
    registerUrl: '',
    linkHref: '',
    description:
      'Carols By Candlelight — an evening of carols and candlelight at NBCFC. Thursday 24 December 2026 at 6:00 PM. All welcome.',
    alt: 'Carols By Candlelight — 24 December 2026 at 6:00 PM at NBCFC',
    image: '/carols-by-candlelight-card-4x3.jpg',
  },
  {
    id: 'new-years-eve-services-2026-12-31',
    name: "New Year's Eve Services",
    slug: 'new-years-eve-services-2026-12-31',
    date: '2026-12-31',
    dateDisplay: 'Thursday 31 Dec 2026',
    /* Two services on the night, and the gap between them, as the church
       announced it. The card body prints this string verbatim. */
    time: '6:00 PM – 8:00 PM · 8:30 PM – 10:30 PM',
    timeShort: '6:00 PM',
    location: '5 Huckleberry Road, Freeway Park, Boksburg',
    category: 'services',
    badge: 'in-person',
    ctaText: 'Register',
    registerUrl:
      'https://forms.cloud.microsoft/pages/responsepage.aspx?id=qwciFJArS0uKbHgkJ4xjR58RQVtWu3pIqmseB_gsX51UOVBSNlI3VEEzN0laUVdERlpYN1BKQlhLNy4u&route=shorturl',
    linkHref: '',
    description:
      "We will have 2 services on New Year's Eve evening — 6:00 PM – 8:00 PM and 8:30 PM – 10:30 PM.",
    image: '/new-years-eve-card-4x3.jpg',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// RECURRING EVENTS — generated from rules, never typed by hand
//
// Two events happen every month on a fixed Sunday:
//
//   • Communion Sunday — the FIRST Sunday of every month
//   • Baptism Sunday   — the FOURTH Sunday of every month
//
// Typing these into the calendar arrays by hand is exactly how they went
// missing: Baptism Sunday was absent from October even though the Church News
// video announces it and /baptism documents it. Generating them from a rule
// means they can never expire, and because Key Dates is derived from this same
// array, the two lists can never disagree.
//
// Baptism service times come from the SAME helper the /baptism page uses, so
// the page and the event card can never show different times.
// ─────────────────────────────────────────────────────────────────────────────

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAYS_LONG = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
];

/** YYYY-MM-DD in the local calendar, so the date never shifts by timezone. */
function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** e.g. 'Sunday 25 Oct 2026' */
function toDisplayDate(date) {
  return `${WEEKDAYS_LONG[date.getDay()]} ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
}

// Only the CURRENT month is generated. These are monthly events, so looking
// further ahead repeats the same two names down the list — Baptism Sunday would
// show once in October and again in November — and drags next month's dates
// into "Upcoming Events" where they read as duplicates rather than news. When
// the month turns over, the next occurrence is generated automatically.
function buildRecurringEvents(from = new Date(), monthsAhead = 1) {
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);

  const out = [];
  const baseYear = start.getFullYear();
  const baseMonth = start.getMonth();

  for (let i = 0; i < monthsAhead; i += 1) {
    const total = baseMonth + i;
    const year = baseYear + Math.floor(total / 12);
    const monthIndex = ((total % 12) + 12) % 12;
    const monthLabel = MONTHS_LONG[monthIndex];

    // Communion Sunday — first Sunday of the month
    const communion = getNthSunday(year, monthIndex, 1);
    if (communion && communion >= start) {
      out.push({
        id: `communion-sunday-${toIsoDate(communion)}`,
        name: 'Communion Sunday',
        slug: `communion-sunday-${toIsoDate(communion)}`,
        date: toIsoDate(communion),
        dateDisplay: toDisplayDate(communion),
        time: '8:30 AM · 10:30 AM · 5:00 PM',
        timeShort: '8:30 AM',
        location: '5 Huckleberry Road, Freeway Park, Boksburg',
        category: 'services',
        badge: 'in-person',
        ctaText: 'Learn more',
        registerUrl: '',
        linkHref: '/visit',
        description:
          `Communion Sunday — ${WEEKDAYS_LONG[communion.getDay()]} ${communion.getDate()} ${monthLabel} ${year}. We share communion together at our Sunday services, remembering what Jesus did for us. Communion is held on the first Sunday of every month.`,
        image: '/communion-sunday-card-4x3.jpg',
      });
    }

    // Baptism Sunday — fourth Sunday of the month. Skipped in paused months
    // (none in December 2026) and pinned to the overridden Sunday in a resume
    // month (January 2027 falls on the 5th Sunday, 31 January).
    const baptism = getBaptismSunday(year, monthIndex);
    const fourthSunday = getNthSunday(year, monthIndex, 4);
    const isRegularBaptismSunday = !!fourthSunday && !!baptism
      && baptism.getDate() === fourthSunday.getDate();
    if (baptism && baptism >= start && !isBaptismPaused(baptism)) {
      out.push({
        id: `baptism-sunday-${toIsoDate(baptism)}`,
        name: 'Baptism Sunday',
        slug: `baptism-sunday-${toIsoDate(baptism)}`,
        date: toIsoDate(baptism),
        dateDisplay: toDisplayDate(baptism),
        // Same helper the /baptism page uses, so the times always match.
        time: getBaptismServiceTimesLabel(baptism),
        timeShort: '8:30 AM',
        location: '5 Huckleberry Road, Freeway Park, Boksburg',
        category: 'services',
        badge: 'in-person',
        ctaText: 'Learn more',
        registerUrl: '',
        linkHref: '/baptism',
        description:
          `Baptism Sunday — ${WEEKDAYS_LONG[baptism.getDay()]} ${baptism.getDate()} ${monthLabel} ${year}. Take the next step of obedience in water baptism, a public declaration of your faith in Jesus.${isRegularBaptismSunday ? ' Baptism is held on the fourth Sunday of every month.' : ''}`,
        image: '/baptism-sunday-card-4x3-v2.jpg',
      });
    }
  }

  return out;
}

// Static entries are listed first, so a hand-added event beats the generated one
// on a shared id. Without this, the November Baptism Sunday added ahead of its
// month would appear twice the moment the generator reaches November.
function dedupeById(list) {
  const seen = new Set();
  return list.filter((ev) => {
    if (!ev?.id || seen.has(ev.id)) return false;
    seen.add(ev.id);
    return true;
  });
}

export const events = dedupeById([...staticEvents, ...buildRecurringEvents()]);

// March 2026 calendar key dates for the calendar strip (Growth Track excluded – see /growth-track)
export const february2026Calendar = [
  { date: '2026-03-01', title: 'Communion Sunday' },
  { date: '2026-03-03', title: 'NBCFC Kids Parents Night' },
  { date: '2026-03-08', title: 'Who Is This Man?', subtitle: 'Series' },
  { date: '2026-03-14', title: 'All Leaders Meeting' },
  { date: '2026-03-23', title: 'Small Groups Quarter 1 Shutdown Week' },
  { date: '2026-03-29', title: 'Small Group Leader Training' },
];

// April 2026 calendar key dates for the calendar strip
export const april2026Calendar = [
  { date: '2026-04-03', title: 'Good Friday', times: ['8 AM', '9:45 AM', '11:30 AM'] },
  { date: '2026-04-03', title: 'Easter at NBCFC Kidz' },
  { date: '2026-04-05', title: 'Easter Sunday', subtitle: 'Resurrection Celebration' },
  { date: '2026-04-05', title: 'Baptism Sunday' },
  { date: '2026-04-05', title: 'Note', subtitle: 'No 5PM Service' },
  { date: '2026-04-10', title: '418 Youth Nights', times: ['7 PM'] },
  { date: '2026-04-12', title: 'Growth Track', subtitle: 'Step 1 - Become a Member' },
  { date: '2026-04-13', title: 'SBI Quarter 2 Starts' },
  { date: '2026-04-13', title: 'Small Groups Launch Week' },
  { date: '2026-04-20', title: 'Small Groups Quarter 2 Starts' },
  { date: '2026-04-22', title: 'Men\'s Night', times: ['7 PM'] },
  { date: '2026-04-26', title: 'Growth Track', subtitle: 'Step 3 - Join a Team' },
];

// May 2026 calendar key dates for the calendar strip
export const may2026Calendar = [
  { date: '2026-05-03', title: 'Communion Sunday' },
  { date: '2026-05-08', title: '418 Youth Nights', times: ['7 PM'] },
  { date: '2026-05-09', title: 'All Leaders Meeting', times: ['8:30 AM', '10:30 AM'] },
  { date: '2026-05-10', title: 'Mother\'s Day Service', subtitle: 'No 5PM Service' },
  { date: '2026-05-14', title: 'Ascension Service', subtitle: 'In-Person', times: ['7 PM'] },
  { date: '2026-05-17', title: 'Growth Track', subtitle: 'Step 3' },
  { date: '2026-05-22', title: '418 Youth Nights', times: ['7 PM'] },
  { date: '2026-05-24', title: 'Baptism Sunday', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-05-24', title: 'Pentecost Sunday Revival Service', times: ['5:00 PM'] },
];

// June 2026 calendar key dates for the calendar strip
export const june2026Calendar = [
  { date: '2026-06-07', title: 'Growth Track', subtitle: 'Step 1 - Become a Member', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-06-07', title: 'Communion Sunday', subtitle: 'AM & PM' },
  { date: '2026-06-07', title: 'The Helper', subtitle: 'Part 4' },
  { date: '2026-06-07', title: 'Roots Album Launch' },
  { date: '2026-06-14', title: 'Growth Track', subtitle: 'Step 2 - Discover Your Design', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-06-20', title: 'All Leaders Meeting', times: ['9:00 AM', '10:00 AM'] },
  { date: '2026-06-21', title: 'Growth Track', subtitle: 'Step 3 - Join a Team', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-06-21', title: "Father's Day", times: ['8:30 AM', '10:30 AM'] },
  { date: '2026-06-21', title: 'Note', subtitle: 'No 5PM Service' },
  { date: '2026-06-22', title: 'Small Group Shutdown Week' },
  { date: '2026-06-28', title: 'Baptism Sunday' },
  { date: '2026-06-28', title: 'Legacy Sunday' },
  { date: '2026-06-30', title: 'Beyond Conference', subtitle: '30 June – 2 July', times: ['7:00 PM'] },
  { date: '2026-06-30', title: 'Beyond Kids Conference', subtitle: '30 June – 2 July · Ages 3+', times: ['7:00 PM'] },
];

// July 2026 calendar key dates for the calendar strip
export const july2026Calendar = [
  { date: '2026-07-19', title: 'Growth Track', subtitle: 'Step 3' },
  { date: '2026-07-19', title: 'Small Group Leaders Meeting Training' },
  { date: '2026-07-20', title: 'SBI Term 3' },
  { date: '2026-07-26', title: 'Baptism Sunday' },
  { date: '2026-07-31', title: '418 Tribes', times: ['7:00 PM'] },
];

// August 2026 calendar key dates for the calendar strip
export const august2026Calendar = [
  { date: '2026-08-02', title: 'Communion Sunday', times: ['8:30 AM', '10:30 AM'] },
  { date: '2026-08-02', title: 'Growth Track', subtitle: 'Step 1 - Become a Member' },
  { date: '2026-08-02', title: 'Revival Service', times: ['5:00 PM'] },
  { date: '2026-08-09', title: 'Worship Night', times: ['5:00 PM'] },
  { date: '2026-08-16', title: 'Growth Track', subtitle: 'Step 3 - Join a Team', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-08-15', title: 'All Leaders Meeting', times: ['9:00 AM'] },
  { date: '2026-08-23', title: 'Baptism Sunday' },
  { date: '2026-08-28', title: "Heartbeat Women's Conference", subtitle: 'Night 1', times: ['7:00 PM'] },
  { date: '2026-08-29', title: "Heartbeat Women's Conference", subtitle: 'Day 2', times: ['9:00 AM'] },
];

// September 2026 calendar key dates for the calendar strip
export const september2026Calendar = [
  { date: '2026-09-06', title: 'Communion Sunday', times: ['8:30 AM', '10:30 AM'] },
  { date: '2026-09-06', title: 'Growth Track', subtitle: 'Step 1 - Become a Member' },
  { date: '2026-09-20', title: 'Growth Track', subtitle: 'Step 3 - Join a Team' },
  { date: '2026-09-14', title: 'Week of Prayer', subtitle: '14-18 September', times: ['6:30 AM - 7:00 AM'] },
  { date: '2026-09-15', title: 'Week of Prayer', subtitle: '14-18 September', times: ['6:30 AM - 7:00 AM'] },
  { date: '2026-09-16', title: 'Week of Prayer', subtitle: '14-18 September', times: ['6:30 AM - 7:00 AM'] },
  { date: '2026-09-17', title: 'Week of Prayer', subtitle: '14-18 September', times: ['6:30 AM - 7:00 AM'] },
  { date: '2026-09-18', title: 'Week of Prayer', subtitle: '14-18 September', times: ['6:30 AM - 7:00 AM'] },
  { date: '2026-09-27', title: 'Baptism Sunday', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-09-27', title: 'Small Groups Leaders Training', times: ['8:30 AM', '10:30 AM'] },
];

// October 2026 calendar key dates for the calendar strip
//
// NOTE: there was no October list in the data — the strip previously stopped at
// September. Entries:
//   - Weekend of Hope, Friday 2 to Sunday 4 October. Modelled one row per day,
//     the same way the Week of Prayer rows work; collapseMultiDayRuns() merges
//     them into a single "2–4 October" block in the strip. Service times are the
//     three Sunday services.
//   - Communion Sunday is the documented monthly recurrence ("the first Sunday
//     of every month" — see the Holy Communion section) and already appears in
//     the March, May, June, August and September lists. It falls on Sunday
//     4 October, the day Weekend of Hope closes.
//   - SBI Open Day is a real event (see `events`, id 'sbi-open-day-2026-10-24')
export const october2026Calendar = [
  { date: '2026-10-02', title: 'Weekend of Hope', subtitle: '2–4 October', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-10-03', title: 'Weekend of Hope', subtitle: '2–4 October', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-10-04', title: 'Weekend of Hope', subtitle: '2–4 October', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-10-04', title: 'Growth Track', subtitle: 'Step 1 - Become a Member', times: ['8:30 AM', '10:30 AM', '5:00 PM'] },
  { date: '2026-10-24', title: 'SBI Open Day', subtitle: '10:00 AM – 2:00 PM' },
];

// November 2026 calendar key dates for the calendar strip
//
// Source: the November '26 "Calendar Overview" board. Every card on it states
// its weekday, and each date below matches that weekday.
//   - 1 Nov, "Christmas at NBCFC": also Communion Sunday and Part 3 of the
//     Life.Money.Legacy series. The Growth Track Step 1 event falls on this same
//     Sunday; the strip shows both blocks, which is what it already does for any
//     day carrying two entries.
//   - 8 and 15 Nov carry no card title on the board, only the series bullet, so
//     the series is used as the entry title.
//   - Life.Money.Legacy runs Part 3 on 1 Nov (inside the Christmas at NBCFC
//     card), Part 4 on 8 Nov, Part 5 on 15 Nov. Part 2 already ran on 25 Oct,
//     which is why November starts at three — the series numbering counts from
//     the October messages, not from the calendar month.
//   - Whether 15 Nov closes the series is not recorded on the board, so no part
//     is marked as final here. Confirm with the church before advertising an end.
//   - Small Group Freedom Night ran on three separate Tuesdays (3, 10, 17 Nov).
//     The 17 Nov block was removed from the public strip on 16 Nov at Thapza's
//     instruction; 3 and 10 Nov are already past.
//   - Times are listed only where the board states them. Nothing is inferred.
//   - All Leaders Meeting (7 Nov), Staff Christmas Party (19 Nov), Dream Team
//     Party (28 Nov) and APN & Ps Lil 31st Anniversary (25 Nov) are on the board
//     but were deliberately left off the public strip. Don't re-add them without
//     checking first.
export const november2026Calendar = [
  { date: '2026-11-01', title: 'Christmas at NBCFC', subtitle: 'Communion Sunday · Life.Money.Legacy Part 3' },
  { date: '2026-11-03', title: 'Small Group Freedom Night', times: ['7:00 PM'] },
  { date: '2026-11-08', title: 'Life.Money.Legacy Part 4', subtitle: 'Sermon Series' },
  { date: '2026-11-10', title: 'Small Group Freedom Night', times: ['7:00 PM'] },
  { date: '2026-11-15', title: 'Life.Money.Legacy Part 5', subtitle: 'Sermon Series' },
  { date: '2026-11-22', title: 'Baptism Sunday' },
  { date: '2026-11-23', title: 'Small Groups Closing' },
  { date: '2026-11-29', title: 'Miracle Offering Sunday', subtitle: 'AM & PM · Ps Nicky' },
];

// December 2026 calendar key dates for the calendar strip
//
// Source: dates and titles supplied by Thapza on 25 Nov 2026. Weekdays were
// checked against the calendar and match: 6, 13, 20 and 27 Dec are Sundays,
// 25 Dec is a Friday, 31 Dec is a Thursday.
//   - No service times were given, so none are listed. Don't infer them.
//   - Communion Sunday is documented as the first Sunday of the month, but it
//     was not in the list handed over for December, so it is not added here.
//   - Baptism was listed for 27 Dec, but baptism is paused for December 2026.
//     The entry is replaced with the pause the church is announcing, so anyone
//     looking for the usual 4th-Sunday baptism is told why it is not there.
export const december2026Calendar = [
  { date: '2026-12-06', title: 'Growth Track', subtitle: 'Step 1' },
  { date: '2026-12-13', title: 'Growth Track', subtitle: 'Step 2-3' },
  { date: '2026-12-20', title: 'Christmas at NBCFC' },
  { date: '2026-12-25', title: 'Online Christmas Service' },
  { date: '2026-12-27', title: 'No Baptism Sunday', subtitle: 'Resumes 31 January 2027' },
  { date: '2026-12-31', title: "New Year's Eve Services" },
];
