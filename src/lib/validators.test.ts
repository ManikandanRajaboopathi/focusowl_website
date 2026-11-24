import { describe, expect, it } from "vitest";
import {
  contactSchema,
  earlyAccessSchema,
  contactServices,
  contactBudgets,
} from "./validators";

const validContact = {
  name: "Jane Doe",
  email: "jane@company.com",
  service: "SaaS Development",
  description: "We need a marketing platform.",
};

describe("contactSchema", () => {
  it("accepts a valid enquiry and trims empty-string optionals", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      phone: "",
      company: "  ",
      budget: undefined,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBeUndefined();
      expect(result.data.company).toBeUndefined();
      expect(result.data.budget).toBeUndefined();
      expect(result.data.service).toBe("SaaS Development");
    }
  });

  it("accepts optional fields when provided", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      phone: "+1 (555) 000-0000",
      company: "Acme Corp",
      budget: "$25k – $50k",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBe("+1 (555) 000-0000");
      expect(result.data.company).toBe("Acme Corp");
      expect(result.data.budget).toBe("$25k – $50k");
    }
  });

  it("rejects a missing name with the frontend message", () => {
    const result = contactSchema.safeParse({ ...validContact, name: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe("Full Name is required.");
    }
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({ ...validContact, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects a missing/empty service", () => {
    const result = contactSchema.safeParse({ ...validContact, service: "" });
    expect(result.success).toBe(false);
  });

  it("rejects a missing description", () => {
    const result = contactSchema.safeParse({ ...validContact, description: "" });
    expect(result.success).toBe(false);
  });

  it("uses the export option lists for service and budget", () => {
    expect(contactServices).toContain("Custom Software Development");
    expect(contactServices).toContain("Other");
    expect(contactServices).toHaveLength(7);
    expect(contactBudgets).toContain("< $25k");
    expect(contactBudgets).toHaveLength(4);
  });
});

describe("earlyAccessSchema", () => {
  it("accepts an email-only lead", () => {
    const result = earlyAccessSchema.safeParse({ email: "jane@company.com" });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = earlyAccessSchema.safeParse({ email: "nope" });
    expect(result.success).toBe(false);
  });
});
