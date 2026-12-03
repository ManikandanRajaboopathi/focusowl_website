import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// Cloudflare local-dev bindings (getCloudflareContext) only for `next dev`.
// Do not run during next build / typegen / tests / Netlify CI — unconditional
// init starts Miniflare and can hang those commands (opennextjs-cloudflare#923).
// Workers runtime testing uses `npm run preview` (opennextjs-cloudflare), not this path.
if (
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PHASE !== "phase-production-build" &&
  !process.env.CI
) {
  void import("@opennextjs/cloudflare").then((m) =>
    m.initOpenNextCloudflareForDev(),
  );
}
