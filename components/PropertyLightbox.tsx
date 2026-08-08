'use client';

import { useCallback, useEffect, useRef, type TouchEvent } from 'react';
import PropertyImage from './PropertyImage';

type PropertyLightboxProps = {
  images: string[];
  propertyName: string;
  activeIndex: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

export default function PropertyLightbox({ images, propertyName, activeIndex, onChange, onClose }: PropertyLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef(0);
  const hasMultipleImages = images.length > 1;

  const previous = useCallback(() => onChange((activeIndex - 1 + images.length) % images.length), [activeIndex, images.length, onChange]);
  const next = useCallback(() => onChange((activeIndex + 1) % images.length), [activeIndex, images.length, onChange]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;

      const controls = dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled)');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  useEffect(() => {
    if (!hasMultipleImages) return;
    const handleArrowKeys = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleArrowKeys);
    return () => window.removeEventListener('keydown', handleArrowKeys);
  }, [hasMultipleImages, next, previous]);

  const handleTouchEnd = (event: TouchEvent) => {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) < 50 || !hasMultipleImages) return;
    if (distance > 0) previous();
    else next();
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-lightbox-title"
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-3 text-white backdrop-blur-sm sm:p-6"
    >
      <h2 id="property-lightbox-title" className="sr-only">{propertyName} image gallery</h2>
      <div className="relative h-[min(82dvh,60rem)] w-full max-w-7xl">
        <PropertyImage
          src={images[activeIndex]}
          alt={`${propertyName}, enlarged view ${activeIndex + 1} of ${images.length}`}
          sizes="100vw"
          className="object-contain"
        />
      </div>

      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image gallery" className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition hover:border-[#c9ab76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ab76] sm:right-7 sm:top-7">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>

      {hasMultipleImages ? (
        <>
          <button type="button" onClick={previous} aria-label="Previous image" className="absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 transition hover:border-[#c9ab76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ab76] sm:left-7">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" onClick={next} aria-label="Next image" className="absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 transition hover:border-[#c9ab76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ab76] sm:right-7">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </>
      ) : null}

      <p aria-live="polite" className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-xs font-semibold tracking-[0.12em] sm:bottom-7">
        {activeIndex + 1} / {images.length}
      </p>
    </div>
  );
}
