'use client';

import React, { useState, useCallback } from 'react';
import { Check } from 'lucide-react';
import { useAnalytics } from '../../hooks/useAnalytics';
import { useScrollReveal } from '../../components/YouthPage/hooks/useScrollReveal';
import { useHeroParallax } from '../../components/YouthPage/hooks/useHeroParallax';
import YouthHero from '../../components/YouthPage/YouthHero';
import YouthSeasonNotice from '../../components/YouthPage/YouthSeasonNotice';
import YouthMarquee from '../../components/YouthPage/YouthMarquee';
import YouthAbout from '../../components/YouthPage/YouthAbout';
import YouthLeadership from '../../components/YouthPage/YouthLeadership';
import YouthPillars from '../../components/YouthPage/YouthPillars';
import YouthExperience from '../../components/YouthPage/YouthExperience';
import YouthGallery from '../../components/YouthPage/YouthGallery';
import YouthPartner from '../../components/YouthPage/YouthPartner';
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

      <YouthSeasonNotice />
      <YouthHero />
      <YouthMarquee />
      <YouthAbout />
      <YouthLeadership />
      <YouthPillars />
      <YouthExperience />
      <YouthGallery />
      <YouthPartner onCopyAccount={showCopyToast} />

      <footer className="youth-418__page-footer">
        {/*
          Decorative wordmark. Drawn as generated content rather than a text node:
          it is a logotype (WCAG 1.4.3 exempts logos and brand names) deliberately
          set at 12% opacity, and as a real text node it is reported by contrast
          checkers that do not apply that exception. Visually identical, and
          pseudo-content is not exposed to assistive tech — which is what
          aria-hidden was already asking for.
        */}
        <p className="youth-418__page-footer-mark" aria-hidden="true" />
        <p className="youth-418__page-footer-copy">
          &copy; {year} 418 Youth | NBCFC.
        </p>
      </footer>
    </div>
  );
}

export default Youth;
