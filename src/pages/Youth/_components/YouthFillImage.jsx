'use client';

import Image from 'next/image';

/**
 * Fill image inside a positioned parent; uses project Cloudinary loader for sharp delivery.
 */
export default function YouthFillImage({
  src,
  alt = '',
  sizes,
  quality = 88,
  priority = false,
  className = '',
  objectPosition = 'center center',
  objectFit,
}) {
  const fitClass =
    objectFit === 'contain' ? ' youth-418__cover-img--contain' : '';

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={quality}
      priority={priority}
      className={`youth-418__cover-img${fitClass} ${className}`.trim()}
      style={{ objectPosition }}
    />
  );
}
