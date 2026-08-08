import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import EnquiryForm from '../../../components/EnquiryForm';
import Footer from '../../../components/Footer';
import Navbar from '../../../components/Navbar';
import PropertyCard from '../../../components/PropertyCard';
import PropertyGallery from '../../../components/PropertyGallery';
import { getProperties, getPropertyBySlug } from '../../../lib/api';
import { siteUrl } from '../../../lib/siteUrl';

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) notFound();

  return {
    title: property.name,
    description: property.description,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title: property.name,
      description: property.description,
      images: property.image ? [{ url: property.image, alt: `${property.name} in ${property.location}` }] : [],
    },
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const [property, properties] = await Promise.all([getPropertyBySlug(slug), getProperties()]);

  if (!property) notFound();

  const similarProperties = properties
    .filter((candidate) => candidate.slug !== property.slug)
    .sort((left, right) => {
      const leftScore = Number(left.propertyType === property.propertyType) + Number(left.status === property.status);
      const rightScore = Number(right.propertyType === property.propertyType) + Number(right.status === property.status);
      return rightScore - leftScore;
    })
    .slice(0, 3);

  const propertyUrl = new URL(`/properties/${property.slug}`, siteUrl).toString();
  const businessPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim();
  const whatsappNumber = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP?.replace(/\D/g, '');
  const whatsappMessage = encodeURIComponent(
    `Hello Central Properties, I am interested in ${property.name}, ${property.location}. Reference: ${property.reference}. Price: ${property.price}. ${propertyUrl}`
  );
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.name,
    description: property.description,
    url: propertyUrl,
    image: property.images?.length ? property.images : [property.image],
    about: {
      '@type': 'Residence',
      name: property.name,
      address: { '@type': 'PostalAddress', addressLocality: property.location, addressRegion: 'Karnataka', addressCountry: 'IN' },
      numberOfBedrooms: property.bedrooms,
      numberOfBathroomsTotal: property.bathrooms,
    },
    offers: {
      '@type': 'Offer',
      price: property.priceValue,
      priceCurrency: 'INR',
      availability: property.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <Navbar />
      <main id="main-content" className="min-h-screen bg-canvas pb-20 pt-32 text-ink sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link href="/#properties" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-ink/65 transition hover:text-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/30">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to residences
          </Link>

          <div className="mt-6 flex flex-col gap-7 border-b border-ink/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-ink/15 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/70">{property.status}</span>
                {property.featured ? <span className="rounded-full bg-bronze px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink">Featured</span> : null}
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">{property.reference}</span>
              </div>
              <h1 className="mt-5 font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">{property.name}</h1>
              <p className="mt-4 text-base text-ink/60">{property.location}</p>
            </div>
            <div className="lg:text-right">
              <p className="font-display text-3xl font-medium text-ink sm:text-4xl">{property.price}</p>
              <p className={`mt-2 text-xs font-semibold uppercase tracking-[0.16em] ${property.available ? 'text-bronze' : 'text-ink/50'}`}>
                {property.available ? 'Available for enquiry' : 'Currently unavailable'}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <PropertyGallery
              images={property.images?.length ? property.images : [property.image]}
              videos={property.videos}
              propertyName={property.name}
            />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start xl:gap-16">
            <div>
              <section aria-labelledby="property-overview-heading">
                <p className="eyebrow">The residence</p>
                <h2 id="property-overview-heading" className="mt-4 font-display text-4xl font-medium text-ink">Considered in every detail.</h2>
                <p className="mt-6 max-w-3xl text-base leading-8 text-ink/65">{property.description}</p>
              </section>

              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
                {[
                  ['Property type', property.propertyType],
                  ['Bedrooms', String(property.bedrooms)],
                  ['Bathrooms', String(property.bathrooms)],
                  ['Area', property.area],
                  ['Furnishing', property.furnishing],
                  ['Availability', property.available ? 'Available' : 'Unavailable'],
                ].map(([label, value]) => (
                  <div key={label} className="bg-white p-5 sm:p-6">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/45">{label}</dt>
                    <dd className="mt-2 text-sm font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <section aria-labelledby="amenities-heading" className="mt-12 border-t border-ink/10 pt-10">
                <p className="eyebrow">Amenities</p>
                <h2 id="amenities-heading" className="mt-4 font-display text-3xl font-medium text-ink">Included with the residence.</h2>
                {property.amenities.length > 0 ? (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {property.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink/70">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bronze" />
                        {amenity}
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-5 text-sm text-ink/60">Amenity details are available on request.</p>}
              </section>

              <section aria-labelledby="location-heading" className="mt-12 border-t border-ink/10 pt-10">
                <p className="eyebrow">Location</p>
                <h2 id="location-heading" className="mt-4 font-display text-3xl font-medium text-ink">{property.location}</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/60">Exact address and viewing instructions are shared privately after an enquiry.</p>
              </section>
            </div>

            <aside aria-label="Property contact options" className="space-y-4 lg:sticky lg:top-32">
              <EnquiryForm propertyName={property.name} propertyReference={property.reference} />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {businessPhone ? (
                  <a href={`tel:${businessPhone.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-ink/15 bg-white px-5 text-sm font-semibold text-ink transition hover:border-bronze hover:text-bronze">
                    Call advisory team
                  </a>
                ) : null}
                {whatsappNumber ? (
                  <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-ink/15 bg-white px-5 text-sm font-semibold text-ink transition hover:border-bronze hover:text-bronze">
                    Enquire on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
                <a href={`mailto:hello@centralpropblr.com?subject=${encodeURIComponent(`Property enquiry: ${property.reference}`)}`} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-ink/15 bg-white px-5 text-sm font-semibold text-ink transition hover:border-bronze hover:text-bronze">
                  Email advisory team
                </a>
              </div>
            </aside>
          </div>
        </div>

        {similarProperties.length > 0 ? (
          <section aria-labelledby="similar-properties-heading" className="mt-20 border-t border-ink/10 px-5 pt-16 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <p className="eyebrow">You may also consider</p>
              <h2 id="similar-properties-heading" className="mt-4 font-display text-4xl font-medium text-ink">Similar residences.</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {similarProperties.map((candidate) => <PropertyCard key={candidate.id} property={candidate} />)}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
