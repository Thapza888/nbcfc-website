'use client';
import React from 'react';
import './Locations.css';
import { useAnalytics } from '../../hooks/useAnalytics';

function Locations() {
  useAnalytics('Locations');
  
  return (
    <div className="locations">
      <div className="locations__container container">
        <h1 className="locations__title">Locations</h1>
        <p className="locations__content">Find a location near you.</p>
      </div>
    </div>
  );
}

export default Locations;


