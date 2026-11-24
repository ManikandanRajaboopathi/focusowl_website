import mongoose, { Schema, model, type Model } from "mongoose";
import type { EnquiryDoc } from "./Enquiry.types";

export type EnquiryModel = Model<EnquiryDoc>;

const enquirySchema = new Schema<EnquiryDoc>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 320,
    // Multiple enquiries from the same customer are allowed (Phase 5.0
    // removed the legacy unique constraint).
  },
  phone: {
    type: String,
    trim: true,
    maxlength: 40,
    default: undefined,
  },
  company: {
    type: String,
    trim: true,
    maxlength: 200,
    default: undefined,
  },
  service: {
    type: String,
    required: true,
  },
  budget: {
    type: String,
    default: undefined,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000,
  },
  status: {
    type: String,
    enum: ["new", "read", "contacted"],
    default: "new",
  },
  emailNotificationStatus: {
    type: String,
    enum: ["pending", "sent", "failed", "skipped"],
    default: "pending",
  },
  idempotencyKey: {
    type: String,
    // Database-level unique index (sparse — dedupes retries with the same
    // key while allowing documents without a key). Migration note for
    // existing databases: createIndex({ idempotencyKey: 1 },
    // { unique: true, sparse: true }).
    unique: true,
    sparse: true,
  },
});

enquirySchema.index({ email: 1, createdAt: -1 });

/**
 * HMR-safe model registration (dev hot-reload re-compiles modules):
 * reuse the already-registered model when present instead of overwriting it.
 */
export const Enquiry: EnquiryModel =
  (mongoose.models["Enquiry"] as EnquiryModel | undefined) ??
  model<EnquiryDoc>("Enquiry", enquirySchema);
