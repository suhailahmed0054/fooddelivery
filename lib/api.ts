import type { Property } from '../data/properties';
import { featuredProperties } from '../data/properties';

const API_BASE_URL = process.env.API_BASE_URL?.replace(/\/$/, '');

export async function getProperties(): Promise<Property[]> {
  if (!API_BASE_URL) {
    return featuredProperties;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/properties`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(2_500),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch properties');
    }

    return (await response.json()) as Property[];
  } catch {
    if (process.env.NODE_ENV === 'development') {
      console.info('Property API is unavailable; using the curated local collection.');
    }
    return featuredProperties;
  }
}

export const getFeaturedProperties = getProperties;

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const localProperty = featuredProperties.find((property) => property.slug === slug) ?? null;

  if (!API_BASE_URL) {
    return localProperty;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/properties/slug/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(2_500),
    });

    if (response.status === 404) return null;
    if (!response.ok) throw new Error('Failed to fetch property');

    return (await response.json()) as Property;
  } catch {
    return localProperty;
  }
}
