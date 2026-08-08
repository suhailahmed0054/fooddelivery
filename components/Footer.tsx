import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-[#ebe6dc] px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-ink/10 pb-16 md:grid-cols-[160px_1fr] md:items-center lg:grid-cols-[176px_1fr_auto] lg:gap-14">
          <div className="flex w-36 items-center justify-center md:w-40 lg:w-44">
            <Image
              src="/assets/logos/logo-central-properties-stacked-full-color.png"
              alt="Central Properties"
              width={256}
              height={256}
              sizes="(min-width: 1024px) 176px, (min-width: 768px) 160px, 144px"
              className="logo-on-light h-auto w-full object-contain object-center"
            />
          </div>
          <div className="max-w-3xl">
            <p className="eyebrow">A more personal property search</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-ink sm:text-6xl">
              Let&apos;s find the address that feels entirely yours.
            </h2>
          </div>
          <div className="md:col-span-2 lg:col-span-1 lg:justify-self-end">
            <a
              href="mailto:hello@centralpropblr.com?subject=Private property consultation"
              className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-bronze hover:text-ink focus:outline-none focus:ring-4 focus:ring-bronze/20"
            >
              Begin a private conversation
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <p className="mt-4 text-sm text-ink/55">hello@centralpropblr.com</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-8 text-xs text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Central Properties Bengaluru</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/#properties" className="transition hover:text-ink">Residences</Link>
            <Link href="/#about" className="transition hover:text-ink">Our approach</Link>
            <a href="mailto:hello@centralpropblr.com" className="transition hover:text-ink">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
