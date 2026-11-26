# Focus Owl Tech — Project Context

Single source of truth for the Focus Owl Tech corporate website development.
All paths are workspace-relative (from the workspace root) so an HDD mount-path
change cannot invalidate this context.

- **App:** `focus-owl-tech/`
- **Design reference:** `executive_azure_slate/DESIGN.md`
- **Original Google Stitch exports (read-only):** `focus_owl_tech_*/code.html`

## Stack

| Item | Value |
| --- | --- |
| Framework | Next.js 16.4.6 (App Router) |
| Language | TypeScript 5 (strict; path alias `@/* → src/*` via `focus-owl-tech/tsconfig.json`) |
| Styling | Tailwind CSS 4.3.3 + `@tailwindcss/turbopack` (`focus-owl-tech/next.config.ts`) |
| React | 19.3.0 |
| 3D (Phase 5.5.1+) | Three.js + React Three Fiber (client-only, dynamically imported; see `focus-owl-tech/docs/ANIMATION_ARCHITECTURE.md`) |
| Paths alias | `@/…` = `focus-owl-tech/src/…` |

## Routes (App Router)

Full route table lives in `focus-owl-tech/src/lib/site.ts` (`routes`). All 7 routes:

| Route | Page | Status (see `focus-owl-tech/docs/DEVELOPMENT_STATUS.md`) |
| --- | --- | --- |
| `/` | Home | Completed (Phase 4.1) |
| `/about` | About | Completed (Phase 4.3) |
| `/services` | Services | Completed (Phase 4.2) |
| `/technologies` | Technologies | Completed (Phase 4.4) |
| `/products` | Products | Completed (Phase 4.5) |
| `/products/day2do` | Day2Do product details | Completed (Phase 4.6, visual-review refinements applied) |
| `/contact` | Contact | Implemented (Phase 4.7, visual-review refinements applied) |

## Design system

- **Source of truth:** rendered HTML/CSS exports (per `focus-owl-tech/docs/design-tokens.md`).
- **Token set:** `focus-owl-tech/src/app/globals.css` (`@theme static`, conflicts C1–C7).
- **Families:** A (About, Services, Technologies, Contact, Day2Do — `h-16` header) and B (Home, Products — `h-20` header). See `focus-owl-tech/src/components/layout/Header.tsx`.
- **Content containers:** Family A = 1280px (Tailwind v4 `max-w-7xl`); Family B = `max-w-[1280px]` (xl 1440px expansion, approved in `Container`).

## Assets

- Local images: `focus-owl-tech/public/images/` (download ledger in `focus-owl-tech/docs/asset-manifest.md`).
- **Day2Do logo:** `focus-owl-tech/public/images/day2do-logo.jpg`.
- Header profile avatar: remote asset — HTTP 403 (undocumented; leave omitted until a valid asset is provided — `focus-owl-tech/docs/asset-manifest.md`).

## Key conventions (do not change unless strictly necessary)

1. Pages live in `focus-owl-tech/src/app/<route>/page.tsx` and compose shared sections from `focus-owl-tech/src/components/sections/<family>/`.
2. Shared layout (`Header`, `Footer`, `MobileMenu`, `PageShell`) is in `focus-owl-tech/src/components/layout/`.
3. Shared UI primitives (`Button`, `Card`, `Container`, `Eyebrow`, `Icon`, `SectionHeading`) are in `focus-owl-tech/src/components/ui/`.
4. Three.js scene components (Phase 5.5.1+) live in `focus-owl-tech/src/components/three/` — always progressive enhancement over the CSS fallback; see `focus-owl-tech/docs/ANIMATION_ARCHITECTURE.md`.
5. **Unverified claims are not migrated** (design-tokens.md "Unverified claims (Phase 6a)"): SOC2/ISO 27001/GDPR badges, uptime/SLA percentages, latency ms, savings %, etc.
6. Export `href="#"` / `data-path` CTAs map to real routes (`focus-owl-tech/src/lib/site.ts`).
7. Fonts: Inter (400–700) + Plus Jakarta Sans (600–700); Material Symbols Outlined loaded in `focus-owl-tech/src/app/layout.tsx`.

## Environment

- `NEXT_PUBLIC_SITE_URL` → `https://focusowl.tech` (default; `focus-owl-tech/.env.example`).
- Phase 5 (server-side, see `docs/DEVELOPMENT_STATUS.md`): `MONGODB_URI` / `MONGODB_URI_DEV` (MongoDB Atlas), `CONTACT_TO_EMAIL` (recipient, default `sales@focusowl.tech`), `ZOHO_MAIL_USER` / `ZOHO_APP_PASSWORD` / `ZOHO_SMTP_HOST` (Zoho Mail), rate-limit vars (`RATE_LIMIT_MAX_CONTACT`, etc.).
- Copied-env note: `focus-owl-tech/src/lib/site.ts` reads the variable via `process.env`; nothing secrets-related is stored in the repo.

## Development quick reference

```bash
npm install          # from focus-owl-tech/
npm run dev          # dev server (port 3000)
npm run build        # production build
npm run lint         # ESLint
npx tsc --noEmit     # type check
```

## Documentation (keep these updated)

- `focus-owl-tech/docs/PROJECT_CONTEXT.md` — this file.
- `focus-owl-tech/docs/DEVELOPMENT_ROADMAP.md` — phase plan and status.
- `focus-owl-tech/docs/DEVELOPMENT_STATUS.md` — current phase details and verification results.
- `focus-owl-tech/docs/SESSION_HANDOVER.md` — instructions for future sessions.
- `focus-owl-tech/docs/export-mapping.md` — export → component/route mapping.
- `focus-owl-tech/docs/ANIMATION_ARCHITECTURE.md` — Three.js/animation architecture (Phase 5.5.x).
- `focus-owl-tech/README.md` — project overview and setup.

## Preservation rules (global)

1. All Stitch exports (`focus_owl_tech_*/`, `executive_azure_slate/`) are **read-only** — never modify, delete, or regenerate.
2. Never redesign previously approved pages (Home/About/Services/Technologies-in-place).
3. Never implement future phases early.
4. No hardcoded absolute filesystem paths in code or docs — use workspace-relative paths.
