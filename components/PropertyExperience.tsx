'use client';

import { useMemo, useState } from 'react';
import type { Property } from '../data/properties';
import { filterProperties, initialPropertyFilters } from '../lib/propertyFilters';
import FeaturedProperties from './FeaturedProperties';
import HeroSection from './HeroSection';

export default function PropertyExperience({ properties }: { properties: Property[] }) {
  const [filters, setFilters] = useState(initialPropertyFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialPropertyFilters);

  const filteredProperties = useMemo(() => filterProperties(properties, appliedFilters), [appliedFilters, properties]);
  const featuredProperty = properties.find((property) => property.featured && property.propertyType === 'Penthouse')
    ?? properties.find((property) => property.featured)
    ?? properties[0];

  const applyFilters = () => {
    setAppliedFilters(filters);
    window.requestAnimationFrame(() => {
      document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const clearFilters = () => {
    setFilters(initialPropertyFilters);
    setAppliedFilters(initialPropertyFilters);
  };

  return (
    <>
      <HeroSection
        filters={filters}
        property={featuredProperty}
        onFiltersChange={setFilters}
        onSearch={applyFilters}
        onClearFilters={clearFilters}
      />
      <FeaturedProperties
        properties={filteredProperties}
        totalProperties={properties.length}
        hasFilters={Object.values(appliedFilters).some(Boolean)}
        onClearFilters={clearFilters}
      />
    </>
  );
}
