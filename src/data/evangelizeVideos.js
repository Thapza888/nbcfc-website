// Programmer by Thapza
// Dynamic data source for the "How to Evangelize" video section.
// Each block = one video card on the page. `youtubeId` is the part after ?v= or the
// last segment of a youtu.be URL.

export const evangelizeVideos = [
  {
    id: 'evangelize-kisha',
    youtubeId: '04iFttWbVYQ',
    title: 'Kisha — How to Evangelize',
    description: '',
    duration: '',
    speaker: 'Kisha',
  },
  {
    id: 'evangelize-ps-t',
    youtubeId: 'o-RQ19f50aI',
    title: 'Ps Tshepiso — How to Evangelize',
    description: '',
    duration: '',
    speaker: 'Ps Tshepiso',
  },
  {
    id: 'evangelize-jermaine',
    youtubeId: 'c4aLYwjnlHg',
    title: 'Jermaine — How to Evangelize',
    description: '',
    duration: '',
    speaker: 'Jermaine',
  },
];

// Build a YouTube thumbnail URL from a video ID.
export function youtubeThumbnail(id, quality = 'maxres') {
  if (!id) return null;
  const map = { maxres: 'maxresdefault', hq: 'hqdefault', mq: 'mqdefault' };
  return `https://i.ytimg.com/vi/${id}/${map[quality] || 'hqdefault'}.jpg`;
}
