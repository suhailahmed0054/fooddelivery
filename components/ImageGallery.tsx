import Image from 'next/image';

export default function ImageGallery() {
  return (
    <section id="about" className="scroll-mt-20 overflow-hidden bg-ink px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
        <div className="max-w-lg">
          <p className="eyebrow text-[#c9ab76]">Quietly well connected</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Local knowledge.
            <span className="block text-white/45">Private access.</span>
          </h2>
          <p className="mt-6 text-base leading-8 text-white/65">
            We work across Bengaluru&apos;s most established neighbourhoods and emerging premium addresses. Our advice is independent, measured, and grounded in what makes a home genuinely worth owning.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-8">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-white/45">Market</dt>
              <dd className="mt-2 font-display text-3xl text-[#d8c5a2]">12+</dd>
              <dd className="mt-1 text-xs text-white/55">prime areas</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-white/45">Review</dt>
              <dd className="mt-2 font-display text-3xl text-[#d8c5a2]">100%</dd>
              <dd className="mt-1 text-xs text-white/55">personally vetted</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-white/45">Service</dt>
              <dd className="mt-2 font-display text-3xl text-[#d8c5a2]">1:1</dd>
              <dd className="mt-1 text-xs text-white/55">advisory</dd>
            </div>
          </dl>
        </div>

        <div className="relative min-h-[520px] sm:min-h-[620px]">
          <div className="absolute left-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85"
              alt="Calm contemporary architecture with natural materials"
              fill
              sizes="(min-width: 1024px) 42vw, 70vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 h-[48%] w-[48%] overflow-hidden rounded-2xl border-[6px] border-ink shadow-elevated">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
              alt="Refined living room with warm timber finishes"
              fill
              sizes="(min-width: 1024px) 28vw, 48vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-[12%] left-[8%] hidden rounded-xl border border-white/15 bg-ink/80 p-5 backdrop-blur-md sm:block">
            <p className="font-display text-2xl text-white">Bengaluru, considered.</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/50">Homes beyond the obvious</p>
          </div>
        </div>
      </div>
    </section>
  );
}
