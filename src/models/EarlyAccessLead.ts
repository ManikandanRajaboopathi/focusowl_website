import mongoose, { Schema, model, type Model } from "mongoose";
import type { EarlyAccessLeadDoc } from "./EarlyAccessLead.types";

const earlyAccessLeadSchema = new Schema<EarlyAccessLeadDoc>({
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
    // Unique: one Early Access registration per email address (Phase 5.0).
    unique: true,
  },
  leadStatus: {
    type: String,
    enum: ["pending", "contacted", "qualified"],
    default: "pending",
  },
});

earlyAccessLeadSchema.index({ email: 1 });

/** HMR-safe model registration (dev hot-reload re-compiles modules). */
export const EarlyAccessLead: Model<EarlyAccessLeadDoc> =
  (mongoose.models["EarlyAccessLead"] as Model<EarlyAccessLeadDoc> | undefined) ??
  model<EarlyAccessLeadDoc>("EarlyAccessLead", earlyAccessLeadSchema);
