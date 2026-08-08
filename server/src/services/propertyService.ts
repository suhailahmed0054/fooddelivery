import mongoose from 'mongoose';
import Property, { type PropertyDocument } from '../models/Property';
import { seedProperties } from '../data/seedProperties';
import type { Property as PropertyResponse } from '../../../data/properties';

type PropertyFilter = {
  status?: string;
  propertyType?: string;
};

type StoredProperty = PropertyDocument & {
  _id: unknown;
};

const toPropertyResponse = (property: PropertyDocument, id: string): PropertyResponse => ({
  id,
  reference: property.reference || `CPB-${id.slice(-6).toUpperCase()}`,
  name: property.name,
  description: property.description || '',
  location: property.location,
  price: property.price,
  priceValue: property.priceValue,
  status: property.status,
  propertyType: property.propertyType,
  bedrooms: property.bedrooms,
  bathrooms: property.bathrooms,
  area: property.area,
  furnishing: property.furnishing || 'Unfurnished',
  amenities: property.amenities || [],
  image: property.image,
  images: property.images?.length ? property.images : [property.image],
  videos: property.videos || [],
  featured: property.featured ?? false,
  available: property.available ?? true,
  slug: property.slug,
});

const localProperties = seedProperties.map((property, index) =>
  toPropertyResponse(property, `local-${index + 1}`)
);

export const fetchProperties = async (filter: PropertyFilter = {}) => {
  const matchesFilter = (property: PropertyDocument) =>
    (!filter.status || property.status === filter.status) &&
    (!filter.propertyType || property.propertyType === filter.propertyType);

  if (mongoose.connection.readyState !== 1) {
    return localProperties.filter(matchesFilter);
  }

  const query: Record<string, string> = {};
  if (filter.status) query.status = filter.status;
  if (filter.propertyType) query.propertyType = filter.propertyType;

  const properties = await Property.find(query).sort({ createdAt: -1 }).limit(24).lean<StoredProperty[]>();
  return properties.map(({ _id, ...property }) => toPropertyResponse(property, String(_id)));
};

export const fetchPropertyBySlug = async (slug: string) => {
  if (mongoose.connection.readyState !== 1) {
    const index = seedProperties.findIndex((property) => property.slug === slug);
    return index >= 0 ? toPropertyResponse(seedProperties[index], `local-${index + 1}`) : null;
  }

  const property = await Property.findOne({ slug }).lean<StoredProperty>();
  if (!property) return null;
  const { _id, ...rest } = property;
  return toPropertyResponse(rest, String(_id));
};

export const fetchPropertyById = async (id: string) => {
  if (mongoose.connection.readyState !== 1) {
    const index = Number(id.replace('local-', '')) - 1;
    return seedProperties[index] ? toPropertyResponse(seedProperties[index], id) : null;
  }

  if (!mongoose.isValidObjectId(id)) return null;
  const property = await Property.findById(id).lean<StoredProperty>();
  if (!property) return null;
  const { _id, ...rest } = property;
  return toPropertyResponse(rest, String(_id));
};

export const createProperties = async (properties: PropertyDocument[]) => {
  if (mongoose.connection.readyState !== 1) {
    throw new Error('A MongoDB connection is required to seed properties.');
  }

  return Property.insertMany(properties, { ordered: false });
};
