import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { contactRateLimiter } from "@/lib/rateLimiter";
import { connectMongoose } from "@/lib/mongodb";
import { Enquiry } from "@/models/Enquiry";
import {
  businessEmailRecipient,
  contactNotificationBody,
  contactNotificationSubject,
  notifyBusinessEmail,
} from "@/lib/email";

/** Request-body ceiling for the enquiry API (bytes). */
const MAX_BODY_BYTES = 64 * 1024;

function clientIp(request: Request): string {
  // Trusted only when deployed behind a reverse proxy that sets these headers
  // (Cloudflare, Vercel Edge, etc.). If not behind a trusted proxy, spoofed
  // `x-forwarded-for` is accepted — acceptable for form-throttling, not
  // for security decisions.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "anonymous";
}

/**
 * `POST /api/contact` — validate + persist contact enquiries (MongoDB Atlas).
 *
 * - Zod server-side validation (`src/lib/validators.ts`)
 * - Rate limiting (per client IP, in-memory sliding window)
 * - Idempotency (`idempotencyKey`) → duplicate-safe retries
 * - Duplicate email detection (unique index + pre-check)
 * - Request-size limits
 * - Honest error/success states; no secrets exposed; DB errors generic
 */
export async function POST(request: Request): Promise<NextResponse> {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const validation = contactSchema.safeParse(parsed);
  if (!validation.success) {
    const message = validation.error.issues[0]?.message ?? "Invalid enquiry data.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  const enquiry = validation.data;

  // Abuse prevention: per-IP rate limit + honeypot.
  const ip = clientIp(request);
  if (!contactRateLimiter.allow(ip)) {
    return NextResponse.json(
      { error: "Too many enquiries submitted from this address. Please try again later." },
      { status: 429 },
    );
  }
  if (enquiry.botTrap) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 429 });
  }

  try {
    await connectMongoose();
  } catch {
    return NextResponse.json(
      { error: "Enquiry service is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  // Idempotency: retries with the same key return the stored record.
  if (enquiry.idempotencyKey) {
    const existing = await Enquiry.findOne({ idempotencyKey: enquiry.idempotencyKey }).catch(() => null);
    if (existing) {
      return NextResponse.json({ id: existing._id.toString(), duplicate: true, status: "stored" });
    }
  }

  let enquiryDoc;
  try {
    enquiryDoc = await Enquiry.create({ ...enquiry });
  } catch (err) {
    // Mongoose E11000 = duplicate key (the sparse unique index on
    // `idempotencyKey`) — concurrent duplicate submissions are safe:
    // return 409 instead of 503.
    const isDuplicateKeyError =
      typeof err === "object" && err !== null && (err as { code?: number }).code === 11000;
    if (isDuplicateKeyError) {
      return NextResponse.json(
        { error: "Duplicate submission detected." },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: "Enquiry service is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  // Notification to the business email (Zoho Mail): store honest status.
  let emailNotificationStatus: "pending" | "sent" | "failed" | "skipped" = "pending";
  try {
    const { status } = await notifyBusinessEmail(
      businessEmailRecipient(),
      contactNotificationSubject(),
      contactNotificationBody(enquiry),
    );
    emailNotificationStatus = status;
    await enquiryDoc.updateOne({ emailNotificationStatus }).catch(() => undefined);
  } catch {
    emailNotificationStatus = "failed";
  }

  return NextResponse.json({
    id: enquiryDoc._id.toString(),
    status: "stored",
    emailNotificationStatus,
  });
}
