'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Property } from '../data/properties';
import Filters, { type PropertyFilters } from './Filters';

type HeroSectionProps = {
  filters: PropertyFilters;
  property?: Property;
  onFiltersChange: (filters: PropertyFilters) => void;
  onSearch: () => void;
  onClearFilters: () => void;
};

const stageCount = 5;

export default function HeroSection({
  filters,
  property,
  onFiltersChange,
  onSearch,
  onClearFilters,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const buildingRef = useRef<HTMLImageElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let animationFrame = 0;
    const update = () => {
      animationFrame = 0;
      const section = sectionRef.current;
      const building = buildingRef.current;
      if (!section || !building) return;

      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel));
      building.style.setProperty('--hero-x', `${Math.sin(progress * Math.PI * 2) * 2.5}vw`);
      building.style.setProperty('--hero-y', `${(progress - 0.5) * -1.5}vh`);
      building.style.setProperty('--hero-scale', String(1.015 + Math.sin(progress * Math.PI) * 0.025));
      setActiveStage(Math.min(stageCount - 1, Math.floor(progress * stageCount)));
    };

    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  const stages = [
    {
      eyebrow: 'Private homes in Bengaluru',
      title: 'Exceptional homes, personally considered.',
      body: 'A discreet collection selected for architecture, location, and lasting value.',
    },
    {
      eyebrow: property ? 'Selected residence' : 'The private collection',
      title: property?.name ?? 'Architecture with enduring relevance.',
      body: property?.description ?? 'Residences considered for design integrity, privacy, and quality of address.',
      meta: property?.location,
    },
    {
      eyebrow: 'The residence',
      title: property ? `${property.bedrooms}-bedroom ${property.propertyType.toLowerCase()}` : 'Homes shaped around real life.',
      body: property ? `${property.area} · ${property.furnishing}` : 'Generous planning, calm interiors, and a sense of permanence.',
      meta: property?.price,
    },
    {
      eyebrow: 'Lifestyle',
      title: 'Considered in every detail.',
      body: property?.amenities.length
        ? property.amenities.slice(0, 4).join(' · ')
        : 'Private amenities and services selected to support daily life.',
      meta: property?.location,
    },
    {
      eyebrow: 'Private access',
      title: 'Find the residence that feels entirely yours.',
      body: property ? `${property.status} · ${property.reference}` : 'Explore the current private collection.',
    },
  ];

  return (
    <>
      <section ref={sectionRef} id="home" aria-labelledby="cinematic-heading" className="cinematic-scroll relative bg-[#030303] text-white">
        <div className="cinematic-viewport sticky top-0 isolate overflow-hidden bg-[#030303]">
          <picture className="absolute inset-0 flex items-center justify-center">
            <source media="(orientation: portrait) and (max-width: 1023px)" srcSet="/images/hero/luxury-building-mobile.webp" />
            <img
              ref={buildingRef}
              src="/images/hero/luxury-building-desktop.webp"
              alt="Illuminated luxury residential tower presented against a black architectural backdrop"
              width={1672}
              height={941}
              fetchPriority="high"
              className="cinematic-building h-full w-full object-contain"
            />
          </picture>

          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(3,3,3,0.18)_64%,rgba(3,3,3,0.82)_100%)]" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/75 to-transparent" />

          <div className="cinematic-stages absolute inset-0 mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12 2xl:px-16">
            {stages.map((stage, index) => (
              <div
                key={stage.eyebrow}
                aria-hidden={activeStage !== index}
                className={`absolute inset-x-5 top-[clamp(7.5rem,18svh,11rem)] max-w-[min(86vw,31rem)] transition-[opacity,transform] duration-700 sm:inset-x-8 lg:inset-x-12 lg:top-[24svh] 2xl:inset-x-16 ${index % 2 ? 'lg:ml-auto' : ''} ${activeStage === index ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'}`}
              >
                <div className="rounded-2xl border border-white/10 bg-black/45 p-5 shadow-2xl backdrop-blur-sm sm:p-7 lg:bg-black/25">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#c9ab76]">{stage.eyebrow}</p>
                  {index === 0 ? (
                    <h1 id="cinematic-heading" className="mt-4 font-display text-[clamp(2.35rem,7vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.045em]">
                      Exceptional homes,
                      <span className="block text-[#d8c5a2]">personally considered.</span>
                    </h1>
                  ) : (
                    <h2 className="mt-4 font-display text-[clamp(2rem,5vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.04em]">{stage.title}</h2>
                  )}
                  <p className="mt-4 max-w-md text-sm leading-6 text-white/70 sm:text-base sm:leading-7">{stage.body}</p>
                  {stage.meta ? <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">{stage.meta}</p> : null}

                  {index === stageCount - 1 ? (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {property ? (
                        <Link href={`/properties/${property.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-[#c9ab76] px-5 text-sm font-semibold text-black transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                          View residence
                        </Link>
                      ) : null}
                      <a href="#property-search" className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition hover:border-[#c9ab76] hover:text-[#d8c5a2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ab76]">
                        Search collection
                      </a>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="cinematic-reduced-copy absolute inset-x-5 top-32 hidden max-w-lg rounded-2xl border border-white/10 bg-black/55 p-6 backdrop-blur-sm sm:inset-x-8 sm:p-8">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#c9ab76]">Private homes in Bengaluru</p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[0.96] tracking-[-0.04em]">Exceptional homes, <span className="block text-[#d8c5a2]">personally considered.</span></h1>
            <p className="mt-4 text-sm leading-6 text-white/70">A discreet collection selected for architecture, location, and lasting value.</p>
            <a href="#property-search" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#c9ab76] px-5 text-sm font-semibold text-black">Explore residences</a>
          </div>

          <div aria-hidden="true" className="absolute bottom-8 right-5 flex flex-col gap-2 sm:right-8 lg:right-12">
            {stages.map((stage, index) => (
              <span key={stage.eyebrow} className={`h-px transition-all duration-500 ${activeStage === index ? 'w-10 bg-[#c9ab76]' : 'ml-auto w-4 bg-white/25'}`} />
            ))}
          </div>

          <div aria-hidden="true" className={`absolute bottom-8 left-5 flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/45 transition-opacity sm:left-8 lg:left-12 ${activeStage === 0 ? 'opacity-100' : 'opacity-0'}`}>
            <span className="h-10 w-px bg-gradient-to-b from-[#c9ab76] to-transparent" />
            Scroll to explore
          </div>
        </div>
      </section>

      <section id="property-search" aria-labelledby="property-search-heading" className="scroll-mt-24 border-y border-white/10 bg-[#070707] px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c9ab76]">Search the collection</p>
            <h2 id="property-search-heading" className="mt-3 font-display text-3xl font-medium sm:text-4xl">A private search, shaped around you.</h2>
          </div>
          <Filters value={filters} onChange={onFiltersChange} onSubmit={onSearch} onClear={onClearFilters} />
        </div>
      </section>
    </>
  );
}
