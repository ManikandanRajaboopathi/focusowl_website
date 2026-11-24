import { afterEach, describe, expect, it } from "vitest";
import { businessEmailRecipient, notifyBusinessEmail } from "./email";

describe("notifyBusinessEmail", () => {
  afterEach(() => {
    delete process.env.ZOHO_MAIL_USER;
    delete process.env.ZOHO_APP_PASSWORD;
    delete process.env.CONTACT_TO_EMAIL;
  });

  it("returns a skipped status when Zoho credentials are missing", async () => {
    delete process.env.ZOHO_MAIL_USER;
    delete process.env.ZOHO_APP_PASSWORD;
    const result = await notifyBusinessEmail("sales@focusowl.tech", "subject", "body");
    expect(result.status).toBe("skipped");
    expect(result.reason).toBe("zoho-credentials-not-configured");
  });

  it("returns a failed status (never a fabricated success) when SMTP is unreachable", async () => {
    process.env.ZOHO_MAIL_USER = "user@focusowl.tech";
    process.env.ZOHO_APP_PASSWORD = "not-a-real-password";
    process.env.ZOHO_SMTP_HOST = "localhost";
    const result = await notifyBusinessEmail("sales@focusowl.tech", "subject", "body");
    // With no SMTP listener the send must fail honestly (no "sent" claim).
    expect(["failed", "skipped"]).toContain(result.status);
  });
});

describe("businessEmailRecipient", () => {
  afterEach(() => {
    delete process.env.CONTACT_TO_EMAIL;
  });

  it("defaults to the canonical contact address", () => {
    delete process.env.CONTACT_TO_EMAIL;
    expect(businessEmailRecipient()).toBe("sales@focusowl.tech");
  });

  it("honors CONTACT_TO_EMAIL when set", () => {
    process.env.CONTACT_TO_EMAIL = "team@focusowl.tech";
    expect(businessEmailRecipient()).toBe("team@focusowl.tech");
  });
});
