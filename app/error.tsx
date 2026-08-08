'use client';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-5 text-center text-ink">
      <div className="max-w-lg">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-4 font-display text-4xl font-medium">The collection could not be displayed.</h1>
        <p className="mt-4 text-sm leading-6 text-ink/60">Please try once more. If the issue continues, contact our advisory team.</p>
        <button onClick={reset} className="mt-7 min-h-12 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:bg-bronze hover:text-ink">Try again</button>
      </div>
    </main>
  );
}
