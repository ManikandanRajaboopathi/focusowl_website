import { NextResponse } from "next/server";
import { earlyAccessSchema } from "@/lib/validators";
import { earlyAccessRateLimiter } from "@/lib/rateLimiter";
import { connectMongoose } from "@/lib/mongodb";
import { EarlyAccessLead } from "@/models/EarlyAccessLead";

/**
 * `POST /api/day2do/early-access` — persist Day2Do early-access leads.
 *
 * - Zod server-side validation (`src/lib/validators.ts`)
 * - Rate limiting (per client IP, in-memory sliding window)
 * - Duplicate email detection (unique index + pre-check)
 * - Request-size limits
 * - Honest error states; no secrets exposed; DB errors generic
 */
const MAX_BODY_BYTES = 64 * 1024;

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "anonymous";
}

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

  const validation = earlyAccessSchema.safeParse(parsed);
  if (!validation.success) {
    const message = validation.error.issues[0]?.message ?? "Invalid request data.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  const lead = validation.data;

  const ip = clientIp(request);
  if (!earlyAccessRateLimiter.allow(ip)) {
    return NextResponse.json(
      { error: "Too many early-access requests from this address. Please try again later." },
      { status: 429 },
    );
  }

  try {
    await connectMongoose();
  } catch {
    return NextResponse.json(
      { error: "Early access service is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  const duplicate = await EarlyAccessLead.findOne({ email: lead.email }).catch(() => null);
  if (duplicate) {
    return NextResponse.json(
      { error: "You have already joined the early access list with this email address." },
      { status: 409 },
    );
  }

  let leadDoc;
  try {
    leadDoc = await EarlyAccessLead.create({ name: lead.name, email: lead.email });
  } catch {
    return NextResponse.json(
      { error: "Early access service is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  return NextResponse.json({ id: leadDoc._id.toString(), status: "stored", leadStatus: "pending" });
}
