import mongoose from "mongoose";

/**
 * Lazily connect to MongoDB (Atlas) via Mongoose.
 *
 * Environment (workspace-relative, no secrets in code):
 * - `MONGODB_URI` — production / explicit MongoDB URI.
 * - `MONGODB_URI_DEV` — development override (e.g. localhost:27017).
 *
 * The connection is created once per process on first use and cached.
 * Throws a plain Error when no URI is configured so callers can degrade
 * honestly (HTTP 503) instead of silently skipping persistence.
 */
let cached: mongoose.Connection | null = null;

export async function connectMongoose(): Promise<mongoose.Connection> {
  if (cached) {
    return cached;
  }
  const uri = process.env.MONGODB_URI || process.env.MONGODB_URI_DEV;
  if (!uri) {
    throw new Error("MONGODB_URI or MONGODB_URI_DEV is not configured");
  }
  await mongoose.connect(uri);
  cached = mongoose.connection;
  return cached;
}

/** Close the cached connection — used by tests and shutdown hooks. */
export async function disconnectMongoose(): Promise<void> {
  if (cached) {
    await mongoose.disconnect();
    cached = null;
  }
}
