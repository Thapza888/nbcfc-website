'use client';
import React from 'react';
import './Streaming.css';
import { useAnalytics } from '../../hooks/useAnalytics';

function Streaming() {
  useAnalytics('Streaming');
  
  return (
    <div className="streaming">
      <div className="streaming__container container">
        <h1 className="streaming__title">Streaming</h1>
        <p className="streaming__content">Join our live streams and full experiences.</p>
      </div>
    </div>
  );
}

export default Streaming;


