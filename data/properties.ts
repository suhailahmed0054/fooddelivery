export type PropertyStatus = 'For Sale' | 'For Rent';
export type PropertyType = 'Apartment' | 'Villa' | 'Penthouse';
export type FurnishingStatus = 'Furnished' | 'Semi-Furnished' | 'Unfurnished';

export type Property = {
  id: string;
  reference: string;
  name: string;
  description: string;
  location: string;
  price: string;
  priceValue: number;
  status: PropertyStatus;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: string;
  furnishing: FurnishingStatus;
  amenities: string[];
  image: string;
  images: string[];
  videos?: string[];
  featured: boolean;
  available: boolean;
  slug: string;
};

export const featuredProperties: Property[] = [
  {
    id: 'embassy-boulevard',
    reference: 'CPB-001',
    name: 'The Boulevard Residence',
    description:
      'A generously proportioned villa shaped around light, privacy, and landscaped outdoor space in one of North Bengaluru’s most established gated communities.',
    location: 'Embassy Boulevard, Yelahanka',
    price: '₹8.9 Cr',
    priceValue: 89_000_000,
    status: 'For Sale',
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 5,
    area: '4,750 sq ft',
    furnishing: 'Semi-Furnished',
    amenities: ['Private garden', 'Clubhouse access', 'Covered parking', '24-hour security'],
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
    ],
    featured: true,
    available: true,
    slug: 'the-boulevard-residence',
  },
  {
    id: 'kingfisher-towers',
    reference: 'CPB-002',
    name: 'Skyline House',
    description:
      'An elevated city residence with expansive entertaining spaces, refined finishes, and long views across central Bengaluru.',
    location: 'Kingfisher Towers, Ashok Nagar',
    price: '₹18.5 Cr',
    priceValue: 185_000_000,
    status: 'For Sale',
    propertyType: 'Penthouse',
    bedrooms: 4,
    bathrooms: 5,
    area: '5,100 sq ft',
    furnishing: 'Furnished',
    amenities: ['Private lift lobby', 'City views', 'Concierge service', 'Three car parks'],
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
    images: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
    ],
    featured: true,
    available: true,
    slug: 'skyline-house',
  },
  {
    id: 'indiranagar-house',
    reference: 'CPB-003',
    name: 'Indiranagar Garden House',
    description:
      'A quiet garden home for lease in the heart of Indiranagar, combining generous family spaces with rare outdoor privacy.',
    location: 'Defence Colony, Indiranagar',
    price: '₹3.2 L / month',
    priceValue: 320_000,
    status: 'For Rent',
    propertyType: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    area: '3,800 sq ft',
    furnishing: 'Semi-Furnished',
    amenities: ['Private garden', 'Staff quarters', 'Covered parking', 'Power backup'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    ],
    featured: true,
    available: true,
    slug: 'indiranagar-garden-house',
  },
  {
    id: 'lavelle-road',
    reference: 'CPB-004',
    name: 'Lavelle Private Residence',
    description:
      'A composed central-city apartment with considered planning, abundant natural light, and immediate access to Bengaluru’s finest cultural and dining addresses.',
    location: 'Lavelle Road, Central Bengaluru',
    price: '₹11.2 Cr',
    priceValue: 112_000_000,
    status: 'For Sale',
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 4,
    area: '3,650 sq ft',
    furnishing: 'Furnished',
    amenities: ['Private lift lobby', 'Balcony', 'Two car parks', '24-hour security'],
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
    ],
    featured: false,
    available: true,
    slug: 'lavelle-private-residence',
  },
  {
    id: 'sadashivanagar',
    reference: 'CPB-005',
    name: 'The Courtyard Villa',
    description:
      'A substantial family villa organised around a private courtyard, with layered indoor-outdoor rooms and a discreet Sadashivanagar address.',
    location: 'Sadashivanagar, Bengaluru',
    price: '₹15.8 Cr',
    priceValue: 158_000_000,
    status: 'For Sale',
    propertyType: 'Villa',
    bedrooms: 5,
    bathrooms: 6,
    area: '6,200 sq ft',
    furnishing: 'Unfurnished',
    amenities: ['Central courtyard', 'Home office', 'Staff quarters', 'Four car parks'],
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85',
    images: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85',
    ],
    featured: false,
    available: true,
    slug: 'the-courtyard-villa',
  },
  {
    id: 'koramangala',
    reference: 'CPB-006',
    name: 'Terrace Nine',
    description:
      'A restrained contemporary apartment with a broad private terrace, calm interiors, and a walkable Koramangala setting.',
    location: 'Koramangala 3rd Block',
    price: '₹6.4 Cr',
    priceValue: 64_000_000,
    status: 'For Sale',
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    area: '2,850 sq ft',
    furnishing: 'Semi-Furnished',
    amenities: ['Private terrace', 'Two car parks', 'Power backup', '24-hour security'],
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85',
    ],
    featured: false,
    available: true,
    slug: 'terrace-nine',
  },
];
