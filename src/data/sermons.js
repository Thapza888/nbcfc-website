/**
 * NBCFC sermon catalogue — static base layer.
 *
 * Sourced from youtube.com/@NBCFconline/streams on 2026-11-02, with exact
 * publish dates and durations read from each video's own watch page.
 *
 * Why this exists: YouTube returns HTTP 404 for this channel's RSS feed
 * (tested 2026-11-02 against /feeds/videos.xml with channel_id, playlist_id
 * and user= variants — all 404, while control channels return 200), and
 * YOUTUBE_API_KEY is not set. Without a feed, the dynamic path returns an
 * empty array and this list is what visitors see.
 *
 * Maintenance: add new Sunday streams at the top. When YOUTUBE_API_KEY is
 * configured the API path takes precedence and this list is only a fallback.
 * A stream ID can be read from any video URL: /watch?v=<ID>.
 */

export const sermons = [
  {
    id: 'RBkcTSkooFY',
    title: 'The Money Test | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-11-22',
    duration: '50:19',
    videoUrl: 'https://www.youtube.com/watch?v=RBkcTSkooFY',
  },
  {
    id: 'f0lKMRyQjUs',
    title: 'Revival Night | NBCFC',
    speaker: 'NBCFC',
    date: '2026-11-15',
    duration: '2:30:45',
    videoUrl: 'https://www.youtube.com/watch?v=f0lKMRyQjUs',
  },
  {
    id: 'S_yIRERjesA',
    title: 'Legacy Sunday | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-11-15',
    duration: '1:02:45',
    videoUrl: 'https://www.youtube.com/watch?v=S_yIRERjesA',
  },
  {
    id: 'jlowhT91zlI',
    title: 'Is it Christlike to be poor? | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-11-10',
    duration: '1:02:55',
    videoUrl: 'https://www.youtube.com/watch?v=jlowhT91zlI',
  },
  {
    id: 'XL6zCKX9LF4',
    title: 'Three spirits that control money | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-11-08',
    duration: '56:36',
    videoUrl: 'https://www.youtube.com/watch?v=XL6zCKX9LF4',
  },
  {
    id: 'nf6W6D6OoAM',
    title: 'Sunday Celebration | NBCFC',
    speaker: 'NBCFC',
    date: '2026-11-08',
    duration: '1:59:15',
    videoUrl: 'https://www.youtube.com/watch?v=nf6W6D6OoAM',
  },
  {
    id: 'oWvKDQCVJ60',
    title: 'Faith | Pastor Tshepiso Malahlela',
    speaker: 'Pastor Tshepiso Malahlela',
    date: '2026-11-02',
    duration: '2:12:45',
    videoUrl: 'https://www.youtube.com/watch?v=oWvKDQCVJ60',
  },
  {
    id: '-1b8EzWawao',
    title: 'The architecture of Favor | Apostle Nicky Van Der Westhuizen',
    speaker: 'Apostle Nicky Van Der Westhuizen',
    date: '2026-11-01',
    duration: '47:41',
    videoUrl: 'https://www.youtube.com/watch?v=-1b8EzWawao',
  },
  {
    id: 'TrnejFmPdcM',
    title: 'Let us Advance | Ps Thabo Marais',
    speaker: 'Ps Thabo Marais',
    date: '2026-10-26',
    duration: '59:03',
    videoUrl: 'https://www.youtube.com/watch?v=TrnejFmPdcM',
  },
  {
    id: 'yE09hXQWHaA',
    title: 'Breaking the Bondage of Debt | Apostle Nicky Van Der Westhuizen',
    speaker: 'Apostle Nicky Van Der Westhuizen',
    date: '2026-10-26',
    duration: '54:36',
    videoUrl: 'https://www.youtube.com/watch?v=yE09hXQWHaA',
  },
  {
    id: 'NFZRq_OJFcc',
    title: 'Do Christians still have a sin nature? | Ps Nicky Van Der Westhuizen',
    speaker: 'Ps Nicky Van Der Westhuizen',
    date: '2026-10-21',
    duration: '1:00:29',
    videoUrl: 'https://www.youtube.com/watch?v=NFZRq_OJFcc',
  },
  {
    id: 'geqgPQbM8-U',
    title: 'The Lord will provide | NBCFC',
    speaker: 'NBCFC',
    date: '2026-10-19',
    duration: '45:00',
    videoUrl: 'https://www.youtube.com/watch?v=geqgPQbM8-U',
  },
  {
    id: 'HbNUZGJW1hA',
    title: 'A Biblical framework for wealth | NBCFC',
    speaker: 'NBCFC',
    date: '2026-10-18',
    duration: '45:23',
    videoUrl: 'https://www.youtube.com/watch?v=HbNUZGJW1hA',
  },
  {
    id: 'YuehClnRISs',
    title: 'Night of Healing | Apostle Nicky Van Der Westhuizen',
    speaker: 'Apostle Nicky Van Der Westhuizen',
    date: '2026-10-12',
    duration: '1:31:14',
    videoUrl: 'https://www.youtube.com/watch?v=YuehClnRISs',
  },
  {
    id: 'kyZndHeoiOw',
    title: 'The Unmerited Favor of God | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-10-11',
    duration: '45:23',
    videoUrl: 'https://www.youtube.com/watch?v=kyZndHeoiOw',
  },
  {
    id: 'kQrJyMc8Dkk',
    title: 'The Greatest Miracle Is That Your Sins Are Forgiven | Weekend of Hope | Pastor Kabelo Mabalane',
    speaker: 'Pastor Kabelo Mabalane',
    date: '2026-10-05',
    duration: '1:09:29',
    videoUrl: 'https://www.youtube.com/watch?v=kQrJyMc8Dkk',
  },
  {
    id: 'qzM80xVVFOM',
    title: 'When Hope Walks In | Weekend of Hope | Pastor Nicky van der Westhuizen',
    speaker: 'Pastor Nicky van der Westhuizen',
    date: '2026-10-05',
    duration: '42:21',
    videoUrl: 'https://www.youtube.com/watch?v=qzM80xVVFOM',
  },
  {
    id: 'UepQRdZ2u8A',
    title: 'Get Out and Compel Them To Come In | Pastor Andrew Walton',
    speaker: 'Pastor Andrew Walton',
    date: '2026-09-27',
    duration: '41:41',
    videoUrl: 'https://www.youtube.com/watch?v=UepQRdZ2u8A',
  },
  {
    id: '12TtcEOdkCE',
    title: 'From Prayer to Rebuilding The Home | Apostle Nicky van der Westhuizen',
    speaker: 'Apostle Nicky van der Westhuizen',
    date: '2026-09-21',
    duration: '1:14:33',
    videoUrl: 'https://www.youtube.com/watch?v=12TtcEOdkCE',
  },
  {
    id: '9aG9mECiHf4',
    title: 'Being A Godly Man | Nicky van der Westhuizen',
    speaker: 'Nicky van der Westhuizen',
    date: '2026-09-20',
    duration: '41:02',
    videoUrl: 'https://www.youtube.com/watch?v=9aG9mECiHf4',
  },
  {
    id: 'qLK7OJ4QhrA',
    title: 'See What God Sees | Pastor Nicky van der Westhuizen',
    speaker: 'Pastor Nicky van der Westhuizen',
    date: '2026-09-19',
    duration: '1:07:30',
    videoUrl: 'https://www.youtube.com/watch?v=qLK7OJ4QhrA',
  },
  {
    id: '3koohVCWf9I',
    title: 'Prayer Rally | NBCFC',
    speaker: 'NBCFC',
    date: '2026-09-17',
    duration: '1:11:20',
    videoUrl: 'https://www.youtube.com/watch?v=3koohVCWf9I',
  },
  {
    id: 'p37Td7oJZS0',
    title: 'Confidence In Prayer | Pastor Nicky van der Westhuizen',
    speaker: 'Pastor Nicky van der Westhuizen',
    date: '2026-09-14',
    duration: '40:22',
    videoUrl: 'https://www.youtube.com/watch?v=p37Td7oJZS0',
  },
  {
    id: 'WPbzbw-Axoc',
    title: 'Pray First, Act Second | Pastor Nicky van der Westhuizen',
    speaker: 'Pastor Nicky van der Westhuizen',
    date: '2026-09-13',
    duration: '40:21',
    videoUrl: 'https://www.youtube.com/watch?v=WPbzbw-Axoc',
  },
  {
    id: '_nHOpgMKnag',
    title: 'Living Under An Open Heaven | Apostle Nicky van der Westhuizen',
    speaker: 'Apostle Nicky van der Westhuizen',
    date: '2026-09-07',
    duration: '53:39',
    videoUrl: 'https://www.youtube.com/watch?v=_nHOpgMKnag',
  },
  {
    id: 'Gu50aWPLFU4',
    title: 'When His Presence Becomes Our Culture | Apostle Nicky van der Westhuizen',
    speaker: 'Apostle Nicky van der Westhuizen',
    date: '2026-09-06',
    duration: '35:31',
    videoUrl: 'https://www.youtube.com/watch?v=Gu50aWPLFU4',
  },
];

export default sermons;
