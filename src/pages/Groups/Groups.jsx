'use client';
import React from 'react';
import './Groups.css';
import { useAnalytics } from '../../hooks/useAnalytics';

function Groups() {
  useAnalytics('Groups');
  
  return (
    <div className="groups">
      <div className="groups__container container">
        <h1 className="groups__title">Groups</h1>
        <p className="groups__content">Join a group and build community.</p>
      </div>
    </div>
  );
}

export default Groups;


