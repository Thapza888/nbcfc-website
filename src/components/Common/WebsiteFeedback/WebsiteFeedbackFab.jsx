'use client';

import React, { memo, useEffect, useState } from 'react';
import Link from 'next/link';
import './WebsiteFeedbackFab.css';

/*
  Scroll offset at which the tab appears.

  The tab is a fixed control pinned to the bottom-right corner — a vertical
  44x120 label from 768 up, a horizontal pill below that. At 375px the
  viewport is only 360px of usable width, so wherever a fixed overlay sits it
  shares a band with something. Sitting mid-viewport it covered the home hero's
  primary CTA; moved to the corner it instead sat on the hero CTAs of the
  taller heroes (/about, /about/story, /visit, /giving, /new-building-project),
  which land at y=646..742 in an 812px viewport at rest.

  Revealing on scroll removes the overlap entirely rather than moving it: once
  the page has scrolled past the hero those CTAs have left the band. It is the
  same device `.back-to-top` uses (there at 280), and it costs one passive
  listener.

  Raising or lowering this number moves the tab in and out of the hero band —
  re-measure occlusion at 375px before changing it.
*/
const REVEAL_AT = 380;

const WebsiteFeedbackFab = memo(function WebsiteFeedbackFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > REVEAL_AT);
    };

    // Run once so a restored scroll position (back/forward, anchor, refresh)
    // does not leave the tab hidden on a page that is already scrolled.
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`website-feedback-fab website-feedback-fab--link${
        visible ? ' website-feedback-fab--visible' : ''
      }`}
    >
      <Link
        href="/resources"
        className="website-feedback-fab__tab"
      >
        Resources
      </Link>
    </div>
  );
});

export default WebsiteFeedbackFab;
