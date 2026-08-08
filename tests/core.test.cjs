const test = require('node:test');
const assert = require('node:assert/strict');

require('ts-node').register({ project: 'server/tsconfig.json', transpileOnly: true });

const { featuredProperties } = require('../data/properties');
const { filterProperties, initialPropertyFilters } = require('../lib/propertyFilters');
const { validateEnquiryPayload } = require('../server/src/services/enquiryService');

const validEnquiry = {
  fullName: 'Asha Rao',
  phone: '+91 98765 43210',
  email: '',
  propertyReference: 'cpb-001',
  message: 'Please arrange a private viewing.',
};

test('enquiry validation normalizes valid contact details and keeps email optional', () => {
  const result = validateEnquiryPayload(validEnquiry);
  assert.deepEqual(result, {
    data: {
      fullName: 'Asha Rao',
      phone: '+919876543210',
      email: undefined,
      propertyReference: 'CPB-001',
      message: 'Please arrange a private viewing.',
    },
  });
});

test('enquiry validation rejects invalid names, phones, emails, and messages', () => {
  assert.match(validateEnquiryPayload({ ...validEnquiry, fullName: '1' }).error, /name/i);
  assert.match(validateEnquiryPayload({ ...validEnquiry, phone: '123' }).error, /phone/i);
  assert.match(validateEnquiryPayload({ ...validEnquiry, email: 'wrong@' }).error, /email/i);
  assert.match(validateEnquiryPayload({ ...validEnquiry, message: 'short' }).error, /message/i);
});

test('property filters combine location, listing type, price, bedrooms, and furnishing', () => {
  const result = filterProperties(featuredProperties, {
    ...initialPropertyFilters,
    location: 'indiranagar',
    listingType: 'For Rent',
    maxPrice: '500000',
    bedrooms: '4',
    furnishing: 'Semi-Furnished',
  });

  assert.deepEqual(result.map((property) => property.reference), ['CPB-003']);
});
