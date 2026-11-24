import { beforeEach, describe, expect, it, vi } from "vitest";

const { store } = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
}));

vi.mock("@/lib/mongodb", () => ({
  connectMongoose: vi.fn(async () => ({ mock: "connected" }) as never),
}));

vi.mock("@/models/EarlyAccessLead", () => ({
  EarlyAccessLead: {
    create: vi.fn(async (doc: Record<string, unknown>) => {
      const key = String(doc.email ?? "");
      if (store.has(key)) {
        const err = new Error("E11000 duplicate key") as Error & { code?: number };
        err.code = 11000;
        throw err;
      }
      const saved = { _id: `id-${store.size + 1}`, ...doc };
      store.set(key, saved);
      return saved;
    }),
    findOne: vi.fn(async (filter: Record<string, unknown>) => store.get(String(filter.email ?? "")) ?? null),
  },
}));

import { POST } from "./route";
import { connectMongoose } from "@/lib/mongodb";
import { earlyAccessRateLimiter } from "@/lib/rateLimiter";

const post = (body: string, headers: Record<string, string> = {}) =>
  POST(new Request("http://localhost:3000/api/day2do/early-access", { method: "POST", body, headers }));

beforeEach(() => {
  store.clear();
  earlyAccessRateLimiter.reset("anonymous");
  vi.mocked(connectMongoose).mockReset().mockImplementation(async () => ({ mock: "connected" }) as never);
});

describe("POST /api/day2do/early-access", () => {
  it("returns 400 for invalid payloads", async () => {
    const notJson = await post("{not-json");
    expect(notJson.status).toBe(400);
    const empty = await post(JSON.stringify({}));
    expect(empty.status).toBe(400);
    const badEmail = await post(JSON.stringify({ email: "nope" }));
    expect(badEmail.status).toBe(400);
  });

  it("returns 503 when MongoDB is not configured", async () => {
    vi.mocked(connectMongoose).mockRejectedValueOnce(new Error("MONGODB_URI not set"));
    const res = await post(JSON.stringify({ email: "jane@company.com" }));
    expect(res.status).toBe(503);
  });

  it("stores a lead and returns 200 with leadStatus pending", async () => {
    const res = await post(JSON.stringify({ email: "jane@company.com" }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.status).toBe("stored");
    expect(data.leadStatus).toBe("pending");
    expect(store.size).toBe(1);
  });

  it("returns 409 for duplicate email registrations", async () => {
    expect((await post(JSON.stringify({ email: "jane@company.com" }))).status).toBe(200);
    const res = await post(JSON.stringify({ email: "jane@company.com" }));
    expect(res.status).toBe(409);
    expect(store.size).toBe(1);
  });

  it("returns 429 after the rate limit is exceeded", async () => {
    const max = Number(process.env.RATE_LIMIT_MAX_EARLY_ACCESS) || 5;
    const statuses: number[] = [];
    for (let i = 0; i < max + 2; i += 1) {
      const res = await post(JSON.stringify({ email: `user${i}@company.com` }));
      statuses.push(res.status);
    }
    expect(statuses).toContain(429);
    expect(statuses[statuses.length - 1]).toBe(429);
  });
});
