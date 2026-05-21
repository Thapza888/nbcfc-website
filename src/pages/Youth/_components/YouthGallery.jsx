'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES, YOUTH_IMAGE_SIZES } from '../_constants';
import YouthFillImage from './YouthFillImage';

export default function YouthGallery() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const touchRef = useRef(null);

  const next = useCallback(
    () => setCurrent((prev) => (prev + 1) % GALLERY_IMAGES.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length),
    []
  );

  useEffect(() => {
    const updateAutoPlay = () => {
      if (typeof window === 'undefined') return;
      setAutoPlay(window.matchMedia('(min-width: 768px)').matches);
    };
    updateAutoPlay();
    window.addEventListener('resize', updateAutoPlay);
    return () => window.removeEventListener('resize', updateAutoPlay);
  }, []);

  useEffect(() => {
    if (!autoPlay) return undefined;
    const t = window.setInterval(next, 5000);
    return () => window.clearInterval(t);
  }, [autoPlay, next]);

  const handleTouchStart = (e) => {
    touchRef.current = e.targetTouches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchRef.current == null) return;
    const diff = touchRef.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    else if (diff < -40) prev();
  };

  return (
    <section id="gallery" className="youth-418__section youth-418__section--alt" aria-labelledby="youth-gallery-title">
      <div className="youth-418__inner">
        <h2 id="youth-gallery-title" className="youth-418__title-xl youth-418__title-center reveal-up">
          Gallery
        </h2>

        <div className="youth-418__gallery reveal-up" aria-label="418 Youth photo gallery">
          <div
            className="youth-418__gallery-track"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={img.src}
                className="youth-418__gallery-slide"
                aria-hidden={i !== current}
                style={{
                  opacity: i === current ? 1 : 0,
                  pointerEvents: i === current ? 'auto' : 'none',
                }}
              >
                <div className="youth-418__gallery-blur" aria-hidden="true">
                  <YouthFillImage
                    src={img.src}
                    alt=""
                    sizes={YOUTH_IMAGE_SIZES.galleryBlur}
                    quality={25}
                  />
                </div>
                <div className="youth-418__gallery-main">
                  <YouthFillImage
                    src={img.src}
                    alt={img.alt}
                    sizes={YOUTH_IMAGE_SIZES.gallery}
                    quality={95}
                    priority={i === current}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="youth-418__gallery-btn youth-418__gallery-btn--prev"
            onClick={prev}
            aria-label="Previous image"
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="youth-418__gallery-btn youth-418__gallery-btn--next"
            onClick={next}
            aria-label="Next image"
          >
            <ChevronRight aria-hidden="true" />
          </button>

          <div className="youth-418__gallery-dots">
            {GALLERY_IMAGES.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`youth-418__gallery-dot${i === current ? ' youth-418__gallery-dot--active' : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
