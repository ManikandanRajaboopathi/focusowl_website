/**
 * Day2Do early-access lead document shape (Mongoose model type).
 */
export interface EarlyAccessLeadDoc {
  name: string;
  email: string;
  /** `pending` → `contacted` → `qualified`. */
  leadStatus?: "pending" | "contacted" | "qualified";
  createdAt: Date;
  updatedAt: Date;
}
