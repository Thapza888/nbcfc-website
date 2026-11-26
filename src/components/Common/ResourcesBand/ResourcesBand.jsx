import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './ResourcesBand.css';

/**
 * The mobile stand-in for the floating RESOURCES tab.
 *
 * The tab is a fixed overlay, and on a 375px screen a fixed overlay sits in the
 * thumb zone and lands on whatever scrolls past it — on the homepage alone it
 * was measured covering the pastors' pills, the sermon card and the events
 * button. It is therefore not rendered below 768px (see
 * WebsiteFeedbackFab.css), and this band takes its place: the same destination,
 * in the flow of the page, where nothing can land on top of it.
 *
 * Shown only below 768px, which is exactly where the tab is hidden — the two
 * can never appear together. Above that width the band is `display: none`, so
 * it leaves the accessibility tree too.
 *
 * No copy was written: the label is the tab's own, and the description is the
 * sentence the site already uses for this page in the navigation.
 */
function ResourcesBand() {
  return (
    <section className="res-band" aria-label="Resources">
      <div className="res-band__inner">
        <Link href="/resources" className="res-band__link">
          <span className="res-band__text">
            <span className="res-band__label">Resources</span>
            <span className="res-band__desc">
              Tools, guides, PDFs, and content to help you grow in your faith and daily walk.
            </span>
          </span>
          <ArrowRight className="res-band__arrow" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default ResourcesBand;
