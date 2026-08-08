import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-5 text-center text-ink">
      <div className="max-w-lg">
        <p className="eyebrow">Residence not found</p>
        <h1 className="mt-4 font-display text-4xl font-medium">This address is no longer in the collection.</h1>
        <p className="mt-4 text-sm leading-6 text-ink/60">Explore the current residences or contact us about privately available homes.</p>
        <Link href="/#properties" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:bg-bronze hover:text-ink">View residences</Link>
      </div>
    </main>
  );
}
