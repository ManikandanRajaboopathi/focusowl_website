# Focus Owl Tech — Next.js

Corporate website migration (App Router, TypeScript, Tailwind CSS).

## Phase status

- **Phase 0 — Scaffolding:** ✅ complete
- **Phase 1 — Assets:** ✅ complete (`docs/asset-manifest.md`)
- **Phase 2 — Design system:** ✅ complete (`docs/design-tokens.md`)
- **Phase 3 — Shared header/footer/nav/page shell:** ✅ complete
- **Phase 4.1 — Home:** ✅ complete (`src/app/page.tsx`)
- **Phase 4.2 — Services:** ✅ complete (`src/app/services/page.tsx`)
- **Phase 4.3 — About:** ✅ complete (`src/app/about/page.tsx`)
- **Phase 4.4 — Technologies:** ✅ complete (`src/app/technologies/page.tsx`, pending final sign-off)
- **Phase 4.5 — Products:** ✅ complete (`src/app/products/page.tsx`)
- **Phase 4.6 — Day2Do product details:** ✅ complete (`src/app/products/day2do/page.tsx`)
- **Phase 4.7 — Contact:** ✅ complete (`src/app/contact/page.tsx`, visual-review refinements applied)
- **Phase 5 — Backend & lead capture:** ✅ Phase 5.0 implemented (API + frontend integration; committed `8c2e844`); ⏸ Phase 5.1 deferred pending MongoDB Atlas / Zoho Mail credentials (`docs/INTEGRATION_SETUP.md`)
- **Phase 5.5.1 — Three.js foundation & brand geometry prototype:** ✅ implemented, pending visual review (`docs/ANIMATION_ARCHITECTURE.md`)
- **Phase 6 — SEO:** ⏸ pending
- **Phase 7 — Final QA:** ⏸ pending
- **Phase 8 — Deployment:** ⏸ pending

See `docs/DEVELOPMENT_STATUS.md` for current phase details and verification results,
and `docs/DEVELOPMENT_ROADMAP.md` for the phase plan.

## Setup

```bash
npm install
cp .env.example .env.local   # optional; defaults to https://focusowl.tech
npm run dev
```

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://focusowl.tech` | Canonical / OG / sitemap / JSON-LD base URL |

See `src/lib/site.ts`.
