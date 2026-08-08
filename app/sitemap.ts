import type { MetadataRoute } from 'next';
import { getProperties } from '../lib/api';
import { siteUrl } from '../lib/siteUrl';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getProperties();

  return [
    { url: siteUrl.toString(), changeFrequency: 'weekly', priority: 1 },
    ...properties.map((property) => ({
      url: new URL(`/properties/${property.slug}`, siteUrl).toString(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
