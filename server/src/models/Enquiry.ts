import { Schema, model, models, type Model } from 'mongoose';

export type EnquiryDocument = {
  fullName: string;
  phone: string;
  email?: string;
  propertyReference: string;
  message: string;
  status: EnquiryStatus;
  createdAt: Date;
  updatedAt: Date;
};

export const enquiryStatuses = ['new', 'contacted', 'qualified', 'closed'] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

const EnquirySchema = new Schema<EnquiryDocument>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 16, index: true },
    email: { type: String, trim: true, lowercase: true, maxlength: 160 },
    propertyReference: { type: String, required: true, trim: true, uppercase: true, maxlength: 40, index: true },
    message: { type: String, required: true, trim: true, maxlength: 1_000 },
    status: { type: String, enum: enquiryStatuses, default: 'new', index: true },
  },
  { timestamps: true }
);

EnquirySchema.index({ phone: 1, propertyReference: 1, createdAt: -1 });

const Enquiry: Model<EnquiryDocument> = models.Enquiry || model<EnquiryDocument>('Enquiry', EnquirySchema);

export default Enquiry;
