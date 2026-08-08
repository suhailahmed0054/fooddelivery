'use client';

import type { FormEvent } from 'react';
import type { PropertyFilters } from '../lib/propertyFilters';
import PremiumSelect, { type PremiumSelectOption } from './PremiumSelect';

export type { PropertyFilters } from '../lib/propertyFilters';

type FiltersProps = {
  value: PropertyFilters;
  onChange: (filters: PropertyFilters) => void;
  onSubmit: () => void;
  onClear: () => void;
};

const priceOptions = [
  { value: '200000', label: '₹2 L' },
  { value: '500000', label: '₹5 L' },
  { value: '10000000', label: '₹1 Cr' },
  { value: '50000000', label: '₹5 Cr' },
  { value: '100000000', label: '₹10 Cr' },
  { value: '150000000', label: '₹15 Cr' },
  { value: '200000000', label: '₹20 Cr' },
];

const controlClassName =
  'h-12 w-full rounded-xl border border-ink/10 bg-white px-4 text-sm text-ink outline-none transition focus:border-bronze focus:ring-4 focus:ring-bronze/10';

const propertyTypeOptions: PremiumSelectOption[] = [
  { value: '', label: 'All residences' },
  { value: 'Apartment', label: 'Apartment' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Penthouse', label: 'Penthouse' },
];

const listingTypeOptions: PremiumSelectOption[] = [
  { value: '', label: 'Buy or rent' },
  { value: 'For Sale', label: 'Buy' },
  { value: 'For Rent', label: 'Rent' },
];

const minPriceOptions: PremiumSelectOption[] = [{ value: '', label: 'No minimum' }, ...priceOptions];
const maxPriceOptions: PremiumSelectOption[] = [{ value: '', label: 'No maximum' }, ...priceOptions];
const bedroomOptions: PremiumSelectOption[] = [
  { value: '', label: 'Any bedrooms' },
  ...[1, 2, 3, 4, 5].map((bedrooms) => ({ value: String(bedrooms), label: `${bedrooms}+ bedrooms` })),
];
const furnishingOptions: PremiumSelectOption[] = [
  { value: '', label: 'Any furnishing' },
  { value: 'Furnished', label: 'Furnished' },
  { value: 'Semi-Furnished', label: 'Semi-Furnished' },
  { value: 'Unfurnished', label: 'Unfurnished' },
];

export default function Filters({ value, onChange, onSubmit, onClear }: FiltersProps) {
  const update = (field: keyof PropertyFilters, nextValue: string) => {
    const nextFilters = { ...value, [field]: nextValue };
    if (field === 'minPrice' && value.maxPrice && Number(nextValue) > Number(value.maxPrice)) nextFilters.maxPrice = '';
    if (field === 'maxPrice' && value.minPrice && Number(nextValue) < Number(value.minPrice)) nextFilters.minPrice = '';
    onChange(nextFilters);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const hasFilters = Object.values(value).some(Boolean);

  return (
    <form
      aria-label="Property search"
      onSubmit={handleSubmit}
      className="relative z-20 grid overflow-visible gap-3 rounded-2xl border border-white/20 bg-[#f8f5ef]/95 p-3 shadow-elevated backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_auto] lg:items-end lg:p-4"
    >
      <label className="flex flex-col gap-2">
        <span className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/55">Location</span>
        <span className="relative">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <input
            value={value.location}
            onChange={(event) => update('location', event.target.value)}
            name="location"
            type="search"
            placeholder="Neighbourhood or landmark"
            className={`${controlClassName} pl-11 placeholder:text-ink/35`}
          />
        </span>
      </label>

      <div className="flex flex-col gap-2">
        <span id="property-type-label" className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/55">Residence</span>
        <PremiumSelect labelId="property-type-label" value={value.propertyType} options={propertyTypeOptions} onChange={(nextValue) => update('propertyType', nextValue)} />
      </div>

      <div className="flex flex-col gap-2">
        <span id="listing-type-label" className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/55">Looking to</span>
        <PremiumSelect labelId="listing-type-label" value={value.listingType} options={listingTypeOptions} onChange={(nextValue) => update('listingType', nextValue)} />
      </div>

      <div className="flex items-end gap-2">
        <button
          type="button"
          onClick={onClear}
          disabled={!hasFilters}
          className="inline-flex h-12 items-center justify-center rounded-xl border border-ink/10 px-4 text-sm font-semibold text-ink transition hover:border-bronze disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear
        </button>
        <button
          type="submit"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-white transition duration-300 hover:bg-bronze focus:outline-none focus:ring-4 focus:ring-bronze/20"
        >
          Explore
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <details className="group sm:col-span-2 lg:col-span-4">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-xl px-2 text-sm font-semibold text-ink/65 outline-none transition hover:text-ink focus-visible:ring-2 focus-visible:ring-bronze/30">
          Refine by price, bedrooms, and furnishing
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 transition group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="grid gap-3 border-t border-ink/10 pt-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2">
            <span id="minimum-price-label" className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/55">Minimum price</span>
            <PremiumSelect labelId="minimum-price-label" value={value.minPrice} options={minPriceOptions} onChange={(nextValue) => update('minPrice', nextValue)} />
          </div>
          <div className="flex flex-col gap-2">
            <span id="maximum-price-label" className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/55">Maximum price</span>
            <PremiumSelect labelId="maximum-price-label" value={value.maxPrice} options={maxPriceOptions} onChange={(nextValue) => update('maxPrice', nextValue)} />
          </div>
          <div className="flex flex-col gap-2">
            <span id="bedrooms-label" className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/55">Bedrooms</span>
            <PremiumSelect labelId="bedrooms-label" value={value.bedrooms} options={bedroomOptions} onChange={(nextValue) => update('bedrooms', nextValue)} />
          </div>
          <div className="flex flex-col gap-2">
            <span id="furnishing-label" className="px-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/55">Furnishing</span>
            <PremiumSelect labelId="furnishing-label" value={value.furnishing} options={furnishingOptions} onChange={(nextValue) => update('furnishing', nextValue)} />
          </div>
        </div>
      </details>
    </form>
  );
}
