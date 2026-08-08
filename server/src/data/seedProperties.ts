import { featuredProperties } from '../../../data/properties';
import type { PropertyDocument } from '../models/Property';

export const seedProperties: PropertyDocument[] = featuredProperties.map(({ id: _id, ...property }) => property);
