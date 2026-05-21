'use client';

import React, { useState, useCallback } from 'react';
import { Check } from 'lucide-react';
import { useAnalytics } from '../../hooks/useAnalytics';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useHeroParallax } from './hooks/useHeroParallax';
import YouthHero from './components/YouthHero';
import YouthMarquee from './components/YouthMarquee';
import YouthAbout from './components/YouthAbout';
import YouthLeadership from './components/YouthLeadership';
import YouthPillars from './components/YouthPillars';
import YouthExperience from './components/YouthExperience';
import YouthGallery from './components/YouthGallery';
import YouthPartner from './components/YouthPartner';
import './Youth.css';

function Youth() {
  useAnalytics('418 Youth');
  useScrollReveal();
  useHeroParallax();

  const [toastVisible, setToastVisible] = useState(false);

  const showCopyToast = useCallback(() => {
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 3000);
  }, []);

  const year = new Date().getFullYear();

  return (
    <div className="youth-418">
      <div className="youth-418__noise" aria-hidden="true" />

      {toastVisible && (
        <div className="youth-418__toast show" role="status" aria-live="polite">
          <Check aria-hidden="true" />
          <span>Copied to clipboard</span>
        </div>
      )}

      <YouthHero />
      <YouthMarquee />
      <YouthAbout />
      <YouthLeadership />
      <YouthPillars />
      <YouthExperience />
      <YouthGallery />
      <YouthPartner onCopyAccount={showCopyToast} />

      <footer className="youth-418__page-footer">
        <p className="youth-418__page-footer-mark" aria-hidden="true">
          418<span>YTH</span>
        </p>
        <p className="youth-418__page-footer-copy">
          &copy; {year} 418 Youth | NBCFC.
        </p>
      </footer>
    </div>
  );
}

export default Youth;
