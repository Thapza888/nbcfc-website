'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import './WebsiteFeedbackFab.css';

function WebsiteFeedbackFab() {
  return (
    <div className="website-feedback-fab website-feedback-fab--link">
      <Link
        href="/resources"
        className="website-feedback-fab__tab"
      >
        Resources
      </Link>
    </div>
  );
}

export default memo(WebsiteFeedbackFab);
