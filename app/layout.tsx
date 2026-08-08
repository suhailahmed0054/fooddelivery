import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { siteUrl } from '../lib/siteUrl';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'Central Properties Bengaluru | Exceptional Private Homes',
    template: '%s | Central Properties Bengaluru',
  },
  description:
    'A privately curated collection of premium villas, apartments, and penthouses across Bengaluru.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Central Properties Bengaluru',
    description: 'Exceptional private homes, personally considered.',
    type: 'website',
    images: [{ url: '/images/hero/luxury-building-desktop.webp', width: 1672, height: 941, alt: 'Central Properties Bengaluru luxury residential tower' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Central Properties Bengaluru',
    description: 'Exceptional private homes, personally considered.',
    images: ['/images/hero/luxury-building-desktop.webp'],
  },
};

export const viewport: Viewport = {
  themeColor: '#131817',
  colorScheme: 'light',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-canvas font-sans text-ink antialiased`}>
        <a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white transition focus:translate-y-0">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
