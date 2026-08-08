import type { Property } from '../data/properties';
import PropertyCard from './PropertyCard';

type FeaturedPropertiesProps = {
  properties: Property[];
  totalProperties: number;
  hasFilters: boolean;
  onClearFilters: () => void;
};

export default function FeaturedProperties({
  properties,
  totalProperties,
  hasFilters,
  onClearFilters,
}: FeaturedPropertiesProps) {
  return (
    <section id="properties" className="scroll-mt-24 bg-canvas px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">The private collection</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-[-0.035em] text-ink sm:text-5xl">
              Homes of character and consequence.
            </h2>
          </div>
          <div className="max-w-md md:text-right">
            <p className="text-sm leading-7 text-ink/60">
              Every home is reviewed for design integrity, quality of address, and long-term relevance.
            </p>
            <p aria-live="polite" className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
              {hasFilters ? `${properties.length} of ${totalProperties} residences` : `${totalProperties} curated residences`}
            </p>
          </div>
        </div>

        {properties.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-ink/10 bg-white px-6 text-center">
            <p className="font-display text-3xl text-ink">No exact matches yet.</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-ink/60">
              Adjust your search, or speak with our advisory team about residences available privately.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-bronze hover:text-bronze"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
