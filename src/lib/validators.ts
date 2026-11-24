import { z } from "zod";

/**
 * Zod validation schemas for the lead-capture endpoints.
 *
 * Field sets mirror the existing frontend forms:
 * - Contact enquiry: `ContactForm` (`src/components/sections/contact/ContactForm.tsx`)
 * - Day2Do early access: `Day2DoEarlyAdopter`
 *   (`src/components/sections/day2do/Day2DoEarlyAdopter.tsx`)
 *
 * Service/budget option lists mirror the Stitch export (`focus_owl_tech_contact_us/code.html`).
 *
 * Schemas are `.strict()` — unknown fields are rejected (no silent stripping).
 * Server enforces length limits + optional honeypot; client enforces the
 * same rules.
 */

export const contactServices = [
  "Custom Software Development",
  "SaaS Development",
  "CRM / ERP Solutions",
  "Web & Mobile Applications",
  "Cloud & Backend Engineering",
  "AI & Automation",
  "Other",
] as const;

export const contactBudgets = [
  "< $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k+",
] as const;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => (v == null || v === "" ? undefined : v));

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Full Name is required.").max(200),
  email: z
    .string()
    .trim()
    .min(1, "Business Email is required.")
    .email("Enter a valid business email address.")
    .max(320),
  phone: optionalText(40),
  company: optionalText(200),
  service: z.enum(contactServices).optional(),
  budget: z.enum(contactBudgets).optional(),
  description: z.string().trim().min(1, "Project Description is required.").max(2000),
  idempotencyKey: z.string().trim().max(255).optional(),
  /** Honeypot for abuse prevention: hidden field must stay empty. */
  botTrap: z.string().trim().max(10).optional(),
}).strict();

export type ContactSchemaOutput = z.infer<typeof contactSchema>;

export const earlyAccessSchema = z
  .object({
    // Existing Day2Do form is email-only; keep name optional server-side.
    name: z.string().trim().min(1, "Name is required.").max(200).optional(),
    email: z
      .string()
      .trim()
      .min(1, "Email address is required.")
      .email("Enter a valid email address.")
      .max(320),
  })
  .strict();

export type EarlyAccessSchemaOutput = z.infer<typeof earlyAccessSchema>;
