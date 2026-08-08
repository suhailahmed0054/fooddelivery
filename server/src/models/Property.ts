import { Schema, model, models, Model } from 'mongoose';
import type { Property } from '../../../data/properties';

export type PropertyDocument = Omit<Property, 'id'>;

const PropertySchema = new Schema<PropertyDocument>(
  {
    reference: { type: String, required: true, unique: true, sparse: true, uppercase: true, trim: true, maxlength: 40 },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2_500, default: '' },
    location: { type: String, required: true, trim: true, maxlength: 160 },
    price: { type: String, required: true, trim: true, maxlength: 40 },
    priceValue: { type: Number, required: true, min: 0, index: true },
    status: { type: String, required: true, enum: ['For Sale', 'For Rent'], index: true },
    propertyType: { type: String, required: true, enum: ['Apartment', 'Villa', 'Penthouse'], index: true },
    bedrooms: { type: Number, required: true, min: 0, max: 30 },
    bathrooms: { type: Number, required: true, min: 0, max: 30 },
    area: { type: String, required: true, trim: true, maxlength: 40 },
    furnishing: {
      type: String,
      required: true,
      enum: ['Furnished', 'Semi-Furnished', 'Unfurnished'],
      default: 'Unfurnished',
      index: true,
    },
    amenities: { type: [String], required: true, default: [] },
    image: { type: String, required: true, trim: true },
    images: { type: [String], required: true, default: [] },
    videos: { type: [String], default: [] },
    featured: { type: Boolean, required: true, default: false, index: true },
    available: { type: Boolean, required: true, default: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  },
  {
    timestamps: true,
  }
);

const Property: Model<PropertyDocument> = models.Property || model<PropertyDocument>('Property', PropertySchema);

export default Property;
