import { describe, expect, it } from "vitest";
import { SlidingWindowRateLimiter } from "./rateLimiter";

describe("SlidingWindowRateLimiter", () => {
  it("allows up to max calls, then rejects", () => {
    const limiter = new SlidingWindowRateLimiter({ max: 3, windowMs: 60_000 });
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("a")).toBe(false);
    // Another key is unaffected.
    expect(limiter.allow("b")).toBe(true);
  });

  it("resets the key window", () => {
    const limiter = new SlidingWindowRateLimiter({ max: 1, windowMs: 60_000 });
    expect(limiter.allow("a")).toBe(true);
    expect(limiter.allow("a")).toBe(false);
    limiter.reset("a");
    expect(limiter.allow("a")).toBe(true);
  });
});
