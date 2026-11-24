/**
 * Contact enquiry document shape (Mongoose model type).
 * Mirrors `src/lib/validators.ts` — keep the two in sync.
 */
export interface EnquiryDoc {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  description: string;
  /** `new` → `read` → `contacted` (set by owners/agents in Phase 6+). */
  status?: "new" | "read" | "contacted";
  /** `pending` | `sent` | `failed` | `skipped` — notification to sales team. */
  emailNotificationStatus?: "pending" | "sent" | "failed" | "skipped";
  /** Optional client-side idempotency key (UUID) — dedupes retries. */
  idempotencyKey?: string;
  createdAt: Date;
  updatedAt: Date;
}
