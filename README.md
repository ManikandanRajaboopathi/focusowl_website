# Focus Owl Tech — Next.js

Corporate website migration (App Router, TypeScript, Tailwind CSS).

## Phase status

- **Phase 0 — Scaffolding:** complete
- Phase 1+ (assets, design system, pages): not started

## Setup

```bash
npm install
cp .env.example .env.local   # optional; defaults to https://focusowltech.com
npm run dev
```

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://focusowltech.com` | Canonical / OG / sitemap / JSON-LD base URL |

See `src/lib/site.ts`.
