import type { Property } from '../data/properties';

export type PropertyFilters = {
  location: string;
  propertyType: string;
  listingType: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  furnishing: string;
};

export const initialPropertyFilters: PropertyFilters = {
  location: '',
  propertyType: '',
  listingType: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  furnishing: '',
};

export const filterProperties = (properties: Property[], filters: PropertyFilters): Property[] => {
  const location = filters.location.trim().toLowerCase();
  const minPrice = Number(filters.minPrice);
  const maxPrice = Number(filters.maxPrice);
  const bedrooms = Number(filters.bedrooms);

  return properties.filter((property) => {
    const matchesLocation = !location || property.location.toLowerCase().includes(location);
    const matchesType = !filters.propertyType || property.propertyType === filters.propertyType;
    const matchesListingType = !filters.listingType || property.status === filters.listingType;
    const matchesMinPrice = !minPrice || property.priceValue >= minPrice;
    const matchesMaxPrice = !maxPrice || property.priceValue <= maxPrice;
    const matchesBedrooms = !bedrooms || property.bedrooms >= bedrooms;
    const matchesFurnishing = !filters.furnishing || property.furnishing === filters.furnishing;

    return matchesLocation && matchesType && matchesListingType && matchesMinPrice && matchesMaxPrice && matchesBedrooms && matchesFurnishing;
  });
};
