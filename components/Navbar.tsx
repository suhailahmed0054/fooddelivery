'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const navItems = [
  { id: 'properties', label: 'Residences', href: '/#properties' },
  { id: 'about', label: 'Our approach', href: '/#about' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== '/') return;

    const sections = ['home', ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const currentSection = pathname === '/' ? activeSection : '';

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/90 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 sm:h-28 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Central Properties home" className="-my-3 block w-24 shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze sm:w-28">
          <Image
            src="/assets/logos/logo-central-properties-stacked-full-color.png"
            alt="Central Properties"
            width={128}
            height={128}
            priority
            sizes="(min-width: 640px) 112px, 96px"
            className="h-auto w-full object-contain object-center"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={currentSection === item.id ? 'location' : undefined}
              className={`rounded-sm border-b py-1 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${currentSection === item.id ? 'border-bronze text-white' : 'border-transparent text-white/70 hover:text-white'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href="mailto:hello@centralpropblr.com?subject=Property consultation"
          className="hidden rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition hover:border-bronze hover:bg-bronze hover:text-ink md:inline-flex"
        >
          Speak to an advisor
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-bronze md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d={menuOpen ? 'M6 18 18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <div id="mobile-navigation" className="border-t border-white/10 bg-black px-5 pb-6 pt-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={currentSection === item.id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-white/10 py-4 text-base transition hover:text-white ${currentSection === item.id ? 'text-[#d8c5a2]' : 'text-white/80'}`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="mailto:hello@centralpropblr.com?subject=Property consultation"
              onClick={() => setMenuOpen(false)}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-bronze px-5 py-3 text-sm font-semibold text-ink"
            >
              Speak to an advisor
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
