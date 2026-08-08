'use client';

import { useCallback, useState } from 'react';
import PropertyImage from './PropertyImage';
import PropertyLightbox from './PropertyLightbox';

type PropertyGalleryProps = {
  images: string[];
  videos?: string[];
  propertyName: string;
};

export default function PropertyGallery({ images, videos = [], propertyName }: PropertyGalleryProps) {
  const galleryImages = images.filter(Boolean);
  const galleryVideos = videos.filter(Boolean);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setActiveImage(null), [setActiveImage]);

  if (galleryImages.length === 0 && galleryVideos.length === 0) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center rounded-2xl bg-stone text-sm font-medium text-ink/55">
        Property images are currently unavailable.
      </div>
    );
  }

  return (
    <>
      <section aria-label={`${propertyName} media gallery`} className="premium-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0">
        {galleryImages.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveImage(index)}
            aria-label={`Open ${propertyName} image ${index + 1} of ${galleryImages.length}`}
            className={`group relative aspect-[4/3] min-w-[88vw] snap-center overflow-hidden rounded-2xl bg-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2 md:min-w-0 ${index === 0 ? 'md:row-span-2 md:aspect-auto md:min-h-[560px]' : 'md:min-h-[274px]'}`}
          >
            <PropertyImage
              src={image}
              alt={`${propertyName}${galleryImages.length > 1 ? `, view ${index + 1}` : ''}`}
              priority={index === 0}
              sizes={index === 0 && galleryImages.length > 1 ? '(min-width: 768px) 66vw, 88vw' : '(min-width: 768px) 34vw, 88vw'}
              className="object-contain transition duration-500 group-hover:scale-[1.015]"
            />
            <span className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">View image</span>
          </button>
        ))}

        {galleryVideos.map((video, index) => (
          <div key={`${video}-${index}`} className="relative aspect-[4/3] min-w-[88vw] snap-center overflow-hidden rounded-2xl bg-ink md:min-w-0 md:min-h-[274px]">
            <video controls playsInline preload="metadata" aria-label={`${propertyName} video tour ${index + 1}`} className="h-full w-full object-contain">
              <source src={video} />
              Your browser does not support property video playback.
            </video>
          </div>
        ))}
      </section>

      {activeImage !== null ? (
        <PropertyLightbox
          images={galleryImages}
          propertyName={propertyName}
          activeIndex={activeImage}
          onChange={setActiveImage}
          onClose={closeLightbox}
        />
      ) : null}
    </>
  );
}
