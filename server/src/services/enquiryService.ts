import mongoose from 'mongoose';
import Enquiry from '../models/Enquiry';
import type { EnquiryDocument, EnquiryStatus } from '../models/Enquiry';
import Property from '../models/Property';

export type EnquiryInput = {
  fullName: string;
  phone: string;
  email?: string;
  propertyReference: string;
  message: string;
};

type ValidationResult =
  | { data: EnquiryInput; error?: never }
  | { data?: never; error: string };

const cleanText = (value: unknown, maxLength: number, preserveNewlines = false): string | null => {
  if (typeof value !== 'string') return null;

  const withoutMarkup = value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
  const normalized = preserveNewlines
    ? withoutMarkup.split(/\r?\n/).map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n')
    : withoutMarkup.replace(/\s+/g, ' ');

  return normalized.slice(0, maxLength);
};

export const validateEnquiryPayload = (payload: unknown): ValidationResult => {
  if (!payload || typeof payload !== 'object') return { error: 'Invalid enquiry data.' };

  const values = payload as Record<string, unknown>;
  const fullName = cleanText(values.fullName, 100);
  const rawPhone = cleanText(values.phone, 24);
  const email = cleanText(values.email, 160);
  const propertyReference = cleanText(values.propertyReference, 40)?.toUpperCase();
  const message = cleanText(values.message, 1_000, true);
  const phone = rawPhone?.replace(/[^\d+]/g, '') ?? '';

  if (!fullName || (fullName.match(/\p{L}/gu)?.length ?? 0) < 2) return { error: 'A valid full name is required.' };
  if (!/^\+?\d{7,15}$/.test(phone)) return { error: 'A valid phone number is required.' };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email address.' };
  if (!propertyReference || !/^[A-Z0-9-]{2,40}$/.test(propertyReference)) return { error: 'A valid property reference is required.' };
  if (!message || message.length < 10) return { error: 'A message of at least 10 characters is required.' };

  return {
    data: {
      fullName,
      phone,
      email: email?.toLowerCase() || undefined,
      propertyReference,
      message,
    },
  };
};

export const saveEnquiry = async (
  input: EnquiryInput
): Promise<{ id: string } | { duplicate: true } | { invalidProperty: true } | { unavailable: true }> => {
  if (mongoose.connection.readyState !== 1) return { unavailable: true };

  if (!(await Property.exists({ reference: input.propertyReference }))) {
    return { invalidProperty: true };
  }

  const duplicateWindowStart = new Date(Date.now() - 5 * 60 * 1_000);
  const duplicate = await Enquiry.exists({
    phone: input.phone,
    propertyReference: input.propertyReference,
    createdAt: { $gte: duplicateWindowStart },
  });

  if (duplicate) return { duplicate: true };

  const enquiry = await Enquiry.create(input);
  return { id: String(enquiry._id) };
};

export type EnquiryResponse = Omit<EnquiryDocument, 'createdAt' | 'updatedAt'> & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

const toResponse = ({ _id, ...enquiry }: EnquiryDocument & { _id: unknown }): EnquiryResponse => ({
  ...enquiry,
  status: enquiry.status || 'new',
  id: String(_id),
  createdAt: enquiry.createdAt.toISOString(),
  updatedAt: enquiry.updatedAt.toISOString(),
});

export const listEnquiries = async (status?: EnquiryStatus) => {
  if (mongoose.connection.readyState !== 1) return null;

  const enquiries = await Enquiry.find(status ? { status } : {})
    .select('-__v')
    .sort({ createdAt: -1 })
    .limit(100)
    .lean<Array<EnquiryDocument & { _id: unknown }>>();

  return enquiries.map(toResponse);
};

export const updateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
  if (mongoose.connection.readyState !== 1) return undefined;
  if (!mongoose.isValidObjectId(id)) return null;

  const enquiry = await Enquiry.findByIdAndUpdate(id, { status }, { new: true })
    .select('-__v')
    .lean<EnquiryDocument & { _id: unknown }>();
  return enquiry ? toResponse(enquiry) : null;
};

export const deleteEnquiry = async (id: string) => {
  if (mongoose.connection.readyState !== 1) return undefined;
  if (!mongoose.isValidObjectId(id)) return false;
  return Boolean(await Enquiry.findByIdAndDelete(id));
};
