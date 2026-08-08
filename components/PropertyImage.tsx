'use client';

import Image from 'next/image';
import { useState } from 'react';

type PropertyImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export default function PropertyImage({ src, alt, sizes, priority = false, className = '' }: PropertyImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError) {
    return (
      <div role="img" aria-label={`${alt}. Image unavailable.`} className="flex h-full w-full items-center justify-center bg-stone px-6 text-center text-sm font-medium text-ink/55">
        Image unavailable
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
