'use client';

const ITEMS = ['ENCOUNTER', 'FREEDOM', 'PURPOSE', 'DIFFERENCE'];

function MarqueeTrack() {
  return (
    <span className="youth-418__marquee-track">
      {ITEMS.map((word) => (
        <span key={word}>
          <span>{word}</span>
          <span aria-hidden="true">•</span>
        </span>
      ))}
    </span>
  );
}

export default function YouthMarquee() {
  return (
    <div className="youth-418__marquee-wrapper" aria-hidden="true">
      <div className="youth-418__marquee-content">
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </div>
  );
}
