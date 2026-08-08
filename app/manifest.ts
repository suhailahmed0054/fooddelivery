import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Central Properties Bengaluru',
    short_name: 'Central Properties',
    description: 'A privately curated collection of premium homes across Bengaluru.',
    start_url: '/',
    display: 'standalone',
    background_color: '#030303',
    theme_color: '#131817',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
