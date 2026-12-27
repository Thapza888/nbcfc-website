/**
 * NBCFC sermon catalogue — static base layer.
 *
 * Sourced from youtube.com/@NBCFconline/streams on 2026-11-02, with exact
 * broadcast dates and durations read from each video's own watch page.
 *
 * `date` is the live-broadcast date (liveBroadcastDetails.startTimestamp),
 * not the upload date. YouTube stamps a Sunday service uploaded on Monday
 * with Monday's date, which moves a Sunday message out of the Sunday archive
 * and makes a Tuesday midweek stream indistinguishable from one. Read the
 * broadcast date; never sort or label by publish date.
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
    // Broadcast 2026-12-27, 08:42 SAST (liveBroadcastDetails.startTimestamp
    // 06:42:33Z, ended 08:24:40Z). Duration is lengthSeconds from the watch
    // page, 6127s. The stream is titled for the service rather than a single
    // message, so the title is the video's own and the speaker slot carries
    // the channel name, as with the other service-titled entries.
    id: 'Cx91KWdVA34',
    title: 'Sunday Celebration | NBCFC',
    speaker: 'NBCFC',
    date: '2026-12-27',
    duration: '1:42:07',
    videoUrl: 'https://www.youtube.com/watch?v=Cx91KWdVA34',
  },
  {
    // Broadcast 2026-12-20 (YouTube: "Streamed live on Dec 20, 2026").
    // Duration is the stream's own length, 38:12. The title is the video's
    // own; the preacher name already sits in the slot the catalogue uses for
    // it, so nothing is rewritten.
    id: '9uyc03OcQzE',
    title: 'Prince of Peace | Pastor Natasha Joubert',
    speaker: 'Pastor Natasha Joubert',
    date: '2026-12-20',
    duration: '38:12',
    videoUrl: 'https://www.youtube.com/watch?v=9uyc03OcQzE',
  },
  {
    // Broadcast 2026-12-13, 10:11 SAST (liveBroadcastDetails.startTimestamp
    // 08:11:41Z). Duration is lengthSeconds from the watch page, 2462s.
    // The title is the video's own; the preacher name already sits in the
    // slot the catalogue uses for it, so nothing is rewritten.
    id: 'ElYPQa6uD24',
    title: 'Everlasting Father | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-12-13',
    duration: '41:02',
    videoUrl: 'https://www.youtube.com/watch?v=ElYPQa6uD24',
  },
  {
    // Broadcast 2026-12-06, 10:10 SAST (liveBroadcastDetails.startTimestamp
    // 08:10:40Z, ended 10:07:10Z) — the Sunday morning service, same 10:10
    // slot as the week before. Duration is lengthSeconds from the watch page,
    // 2870s. The title is the video's own; the preacher name already sits in
    // the slot the catalogue uses for it, so nothing is rewritten.
    id: '5DRhaEXrID8',
    title: 'He will be called - Mighty God | Apostle Nicky Van Der Westhuizen',
    speaker: 'Apostle Nicky Van Der Westhuizen',
    date: '2026-12-06',
    duration: '47:50',
    videoUrl: 'https://www.youtube.com/watch?v=5DRhaEXrID8',
  },
  {
    // Broadcast 2026-11-29, 10:10 SAST (liveBroadcastDetails.startTimestamp
    // 08:10:12Z, ended 09:55:38Z). Duration is lengthSeconds from the watch
    // page, 6340s. The title is the video's own, with the channel name
    // replaced by the preacher in the slot the catalogue uses for it.
    id: '-KvF5q8Ck54',
    title: 'He will be called - Wonderful Counsellor | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-11-29',
    duration: '1:45:40',
    videoUrl: 'https://www.youtube.com/watch?v=-KvF5q8Ck54',
  },
  {
    id: 'RBkcTSkooFY',
    title: 'The Money Test | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-11-22',
    duration: '50:19',
    videoUrl: 'https://www.youtube.com/watch?v=RBkcTSkooFY',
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
    id: 'XL6zCKX9LF4',
    title: 'Three spirits that control money | Pastor Nicky Van Der Westhuizen',
    speaker: 'Pastor Nicky Van Der Westhuizen',
    date: '2026-11-08',
    duration: '56:36',
    videoUrl: 'https://www.youtube.com/watch?v=XL6zCKX9LF4',
  },
  {
    id: 'oWvKDQCVJ60',
    title: 'Faith | Pastor Tshepiso Malahlela',
    speaker: 'Pastor Tshepiso Malahlela',
    date: '2026-11-01',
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
    date: '2026-10-25',
    duration: '59:03',
    videoUrl: 'https://www.youtube.com/watch?v=TrnejFmPdcM',
  },
  {
    id: 'yE09hXQWHaA',
    title: 'Breaking the Bondage of Debt | Apostle Nicky Van Der Westhuizen',
    speaker: 'Apostle Nicky Van Der Westhuizen',
    date: '2026-10-25',
    duration: '54:36',
    videoUrl: 'https://www.youtube.com/watch?v=yE09hXQWHaA',
  },
  {
    id: 'NFZRq_OJFcc',
    title: 'Do Christians still have a sin nature? | Ps Nicky Van Der Westhuizen',
    speaker: 'Ps Nicky Van Der Westhuizen',
    date: '2026-10-20',
    duration: '1:00:29',
    videoUrl: 'https://www.youtube.com/watch?v=NFZRq_OJFcc',
  },
  {
    id: 'geqgPQbM8-U',
    title: 'The Lord will provide | NBCFC',
    speaker: 'NBCFC',
    date: '2026-10-18',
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
    date: '2026-10-11',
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
    date: '2026-10-04',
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
    date: '2026-09-20',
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
    id: 'p37Td7oJZS0',
    title: 'Confidence In Prayer | Pastor Nicky van der Westhuizen',
    speaker: 'Pastor Nicky van der Westhuizen',
    date: '2026-09-13',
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
    date: '2026-09-06',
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
