import { beforeEach, describe, expect, it, vi } from "vitest";

const { store, counter } = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  counter: { n: 0 },
}));

vi.mock("@/lib/mongodb", () => ({
  connectMongoose: vi.fn(async () => ({ mock: "connected" }) as never),
}));

vi.mock("@/lib/email", () => ({
  notifyBusinessEmail: vi.fn(async () => ({ status: "skipped" as const })),
  businessEmailRecipient: vi.fn(() => "sales@focusowl.tech"),
  contactNotificationSubject: vi.fn(() => "test subject"),
  contactNotificationBody: vi.fn(() => "test body"),
}));

vi.mock("@/models/Enquiry", () => ({
  Enquiry: {
    create: vi.fn(async (doc: Record<string, unknown>) => {
      const key = doc.idempotencyKey
        ? `${String(doc.email)}|${String(doc.idempotencyKey)}`
        : `${String(doc.email)}|#n${counter.n += 1}`;
      if (store.has(key)) {
        const err = new Error("E11000 duplicate key") as Error & { code?: number };
        err.code = 11000;
        throw err;
      }
      const saved = {
        _id: `id-${store.size + 1}`,
        ...doc,
        updateOne: () => Promise.resolve({ ok: 1 }),
      };
      store.set(key, saved);
      return saved;
    }),
    findOne: vi.fn(async (filter: Record<string, unknown>) => {
      if (filter.idempotencyKey !== undefined) {
        for (const doc of store.values()) {
          if ((doc as Record<string, unknown>).idempotencyKey === filter.idempotencyKey) {
            return doc;
          }
        }
      }
      return null;
    }),
    updateOne: vi.fn(async () => ({ ok: 1 })),
  },
}));

import { POST } from "./route";
import { Enquiry } from "@/models/Enquiry";
import { connectMongoose } from "@/lib/mongodb";
import { notifyBusinessEmail } from "@/lib/email";
import { contactRateLimiter } from "@/lib/rateLimiter";

const validBody = {
  name: "Jane Doe",
  email: "jane@company.com",
  service: "SaaS Development",
  description: "We need a marketing platform.",
};

const post = (body: string, headers: Record<string, string> = {}) =>
  POST(new Request("http://localhost:3000/api/contact", { method: "POST", body, headers }));

const validBodyJson = () => JSON.stringify(validBody);

beforeEach(() => {
  store.clear();
  contactRateLimiter.reset("anonymous");
  vi.mocked(connectMongoose).mockReset().mockImplementation(async () => ({ mock: "connected" }) as never);
  vi.mocked(notifyBusinessEmail).mockReset().mockImplementation(async () => ({ status: "skipped" as const }));
});

describe("POST /api/contact — validation", () => {
  it("returns 400 for invalid JSON", async () => {
    const res = await post("{not-json");
    expect(res.status).toBe(400);
  });

  it("returns 400 for payloads failing server-side validation", async () => {
    const missingName = await post(JSON.stringify({ ...validBody, name: "" }));
    expect(missingName.status).toBe(400);
    const badEmail = await post(JSON.stringify({ ...validBody, email: "nope" }));
    expect(badEmail.status).toBe(400);
    const badService = await post(JSON.stringify({ ...validBody, service: "" }));
    expect(badService.status).toBe(400);
  });

  it("rejects unknown fields (strict schemas)", async () => {
    const res = await post(JSON.stringify({ ...validBody, unexpectedField: "nope" }));
    expect(res.status).toBe(400);
  });

  it("returns 413 for oversized bodies (even without Content-Length)", async () => {
    const res = await post(JSON.stringify({ ...validBody, hugeField: "x".repeat(64 * 1024) }));
    expect(res.status).toBe(413);
  });
});

describe("POST /api/contact — storage behavior (mocked DB)", () => {
  it("returns 503 when MongoDB is not configured", async () => {
    vi.mocked(connectMongoose).mockRejectedValueOnce(new Error("MONGODB_URI not set"));
    const res = await post(validBodyJson());
    expect(res.status).toBe(503);
  });

  it("stores enquiries and returns 200", async () => {
    const res = await post(validBodyJson());
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.status).toBe("stored");
    expect(typeof data.id).toBe("string");
    expect(store.size).toBe(1);
  });

  it("allows multiple enquiries from the same email (unique constraint removed)", async () => {
    const first = await post(validBodyJson());
    expect(first.status).toBe(200);
    const second = await post(validBodyJson());
    expect(second.status).toBe(200);
    const data = await second.json();
    expect(data.status).toBe("stored");
    const stored = Array.from(store.values()) as Array<Record<string, unknown>>;
    expect(stored.filter((doc) => doc.email === "jane@company.com").length).toBe(2);
  });

  it("is idempotent: same idempotencyKey returns duplicate", async () => {
    const key = "stable-key-123";
    const first = await post(JSON.stringify({ ...validBody, idempotencyKey: key }));
    expect(first.status).toBe(200);
    const second = await post(JSON.stringify({ ...validBody, idempotencyKey: key }));
    expect(second.status).toBe(200);
    const data = await second.json();
    expect(data.duplicate).toBe(true);
    expect(store.size).toBe(1);
  });

  it("returns 409 on concurrent duplicates (E11000 during create)", async () => {
    // Simulate a race: findOne misses, but create throws E11000 (unique idempotencyKey).
    vi.mocked(Enquiry.findOne).mockResolvedValueOnce(null);
    const err = new Error("E11000 duplicate key") as Error & { code?: number };
    err.code = 11000;
    vi.mocked(Enquiry.create).mockRejectedValueOnce(err);
    const res = await post(JSON.stringify({ ...validBody, idempotencyKey: "race-key" }));
    expect(res.status).toBe(409);
    const data = await res.json();
    expect(data.error).toBeTruthy();
  });

  it("returns 503 when database creation fails (non-duplicate errors)", async () => {
    vi.mocked(Enquiry.create).mockRejectedValueOnce(new Error("connection lost"));
    const res = await post(validBodyJson());
    expect(res.status).toBe(503);
  });
});

describe("POST /api/contact — abuse prevention", () => {
  it("returns 429 after the rate limit is exceeded (per client IP)", async () => {
    const max = Number(process.env.RATE_LIMIT_MAX_CONTACT) || 10;
    const statuses: number[] = [];
    for (let i = 0; i < max + 2; i += 1) {
      const res = await post(validBodyJson());
      statuses.push(res.status);
    }
    expect(statuses[statuses.length - 1]).toBe(429);
    expect(statuses).toContain(429);
  });

  it("returns 429 when the honeypot field is filled", async () => {
    const res = await post(JSON.stringify({ ...validBody, botTrap: "honeypot" }));
    expect(res.status).toBe(429);
  });
});

describe("POST /api/contact — notification status (honest states)", () => {
  it("stores the enquiry even when email config is missing (status skipped)", async () => {
    vi.mocked(notifyBusinessEmail).mockResolvedValueOnce({ status: "skipped" });
    const res = await post(validBodyJson());
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.emailNotificationStatus).toBe("skipped");
  });

  it("reports email delivery failures without invalidating the stored enquiry", async () => {
    vi.mocked(notifyBusinessEmail).mockResolvedValueOnce({ status: "failed" });
    const res = await post(validBodyJson());
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.emailNotificationStatus).toBe("failed");
    expect(store.size).toBe(1);
  });

  it("returns pending when the email status is not yet determined", async () => {
    vi.mocked(notifyBusinessEmail).mockResolvedValueOnce({ status: "pending" });
    const res = await post(validBodyJson());
    const data = await res.json();
    expect(data.emailNotificationStatus).toBe("pending");
  });
});
