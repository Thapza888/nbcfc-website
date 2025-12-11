'use client';

import React from 'react';
import './Giving.css';
import { useAnalytics } from '../../hooks/useAnalytics';

function Giving() {
  useAnalytics('Giving');

  return (
    <div className="giving">
      <div className="giving__container container">
        <h1 className="giving__title">Giving</h1>
        <p className="giving__content">Support the mission through your generosity.</p>
      </div>
    </div>
  );
}

export default Giving;


