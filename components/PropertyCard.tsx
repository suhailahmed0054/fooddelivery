import Link from 'next/link';
import type { Property } from '../data/properties';
import PropertyImage from './PropertyImage';

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-ink/[0.08] bg-white transition duration-500 hover:-translate-y-1 hover:shadow-elevated">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone">
        <Link href={`/properties/${property.slug}`} aria-label={`View ${property.name}`} className="block h-full">
          <PropertyImage
            src={property.image}
            alt={`${property.name} in ${property.location}`}
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 100vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/55 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
          {property.status}
        </span>
        {property.featured ? (
          <span className="absolute right-4 top-4 rounded-full bg-bronze px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink">
            Featured
          </span>
        ) : null}
        <span className="absolute bottom-4 left-4 text-sm font-medium text-white">{property.location}</span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <p className="text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-bronze">{property.propertyType}</p>
            <h3 className="mt-2 font-display text-2xl font-medium leading-tight text-ink">
              <Link href={`/properties/${property.slug}`} className="rounded-sm transition hover:text-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/30">
                {property.name}
              </Link>
            </h3>
          </div>
          <p className="whitespace-nowrap text-base font-semibold text-ink">{property.price}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/[0.08] pt-4 text-xs font-medium text-ink/55">
          <span>{property.bedrooms} Beds</span>
          <span>{property.bathrooms} Baths</span>
          <span>{property.area}</span>
          <span>{property.furnishing}</span>
          <span className={property.available ? 'text-ink/70' : 'text-bronze'}>{property.available ? 'Available' : 'Currently unavailable'}</span>
        </div>

        <Link
          href={`/properties/${property.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-bronze focus:outline-none focus:ring-2 focus:ring-bronze/30"
        >
          View residence
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
