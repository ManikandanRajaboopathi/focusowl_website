# Development Roadmap — Focus Owl Tech (Next.js)

Phase plan and status. Full context: `focus-owl-tech/docs/PROJECT_CONTEXT.md`;
current status detail: `focus-owl-tech/docs/DEVELOPMENT_STATUS.md`.

| Phase | Scope | Status | Notes |
| --- | --- | --- | --- |
| 0 | Project scaffolding | ✅ Complete | |
| 1 | Asset extraction and organization | ✅ Complete | `docs/asset-manifest.md` |
| 2 | Shared design system and UI components | ✅ Complete | `docs/design-tokens.md` |
| 3 | Shared header, footer, navigation, page layout | ✅ Complete | |
| 4.1 | Home page | ✅ Complete | `focus-owl-tech/src/app/page.tsx` |
| 4.2 | Services page | ✅ Complete | `focus-owl-tech/src/app/services/page.tsx` |
| 4.3 | About page | ✅ Complete | `focus-owl-tech/src/app/about/page.tsx` |
| 4.4 | Technologies page | ✅ Complete | `focus-owl-tech/src/app/technologies/page.tsx`; post-review refinements applied (heading parity verified, topology labels updated) |
| 4.5 | Products page | ✅ Complete | `focus-owl-tech/src/app/products/page.tsx` |
| 4.6 | Day2Do product details page | ✅ Complete | `focus-owl-tech/src/app/products/day2do/page.tsx`; Day2Do full-page desktop visual-review refinements applied (dashboard constrained to Family A 1280px; claims neutralized; early-adopter form updated; verified PASS per `DEVELOPMENT_STATUS.md`) |
| 4.7 | Contact page | ✅ Complete | `focus-owl-tech/src/app/contact/page.tsx`; implemented per `focus_owl_tech_contact_us/code.html`; user visual-review refinements applied (claims neutralized, LinkedIn card removed, availability notice added, verified PASS per `DEVELOPMENT_STATUS.md`) |
| 5.0 | Backend & lead capture (MongoDB Atlas wiring, Zod, Route Handlers, frontend integration, Zoho Mail service) — final refinements applied (unique email constraint removed; idempotency via unique `idempotencyKey` index; canonical site URL `https://focusowl.tech`; HMR guards) | ✅ Complete (implemented; not yet live — credentials pending) | Committed `8c2e844`. Live MongoDB Atlas / Zoho Mail activation is deferred to Phase 5.1 |
| 5.1 | Live MongoDB Atlas + Zoho Mail configuration and integration testing — `docs/INTEGRATION_SETUP.md` (MongoDB/Zoho DNS verification, SMTP, live form testing, release checklist) | ⏸ Deferred (credentials required) | Not started; do not activate integrations until credentials are delivered |
| 5.5 | Three.js animation program — **Option C — Hybrid Brand Ecosystem**: premium brand-inspired geometric owl/eye core plus an ecosystem representing AI, SaaS, Cloud, Software Engineering and Automation. Subphases below; the approved Home hero is the target surface (no new page, no hero redesign). See `docs/ANIMATION_ARCHITECTURE.md` | ⏸ In progress (5.5.1) | Lightweight fallbacks, reduced-motion support; do not redesign the approved frontend |
| 5.5.1 | Three.js foundation & brand geometry prototype — scene architecture, logo-derived layered owl head core, placeholder ecosystem nodes, progressive-enhancement fallbacks, performance baseline & budgets | ⏸ Current active phase | Implemented with logo-derived refinement + final visual quality pass, pending final approval (branch `phase-5.5-animation`) |
| 5.5.2 | Complete ecosystem hero and animation choreography — full AI / SaaS / Cloud / Software Engineering / Automation nodes, optional Day2Do DOM product indicator, coordinated motion | ⏸ Pending | Not started (do not implement early) |
| 5.5.3 | Website-wide scroll and interaction animations | ⏸ Pending | Not started |
| 5.5.4 | Performance, accessibility and animation optimization | ⏸ Pending | Not started |
| 6 | SEO and content consistency — **including unified header branding and navigation consistency across pages** | ⏸ Pending | |
| 7 | Final QA | ⏸ Pending | |
| 8 | Deployment | ⏸ Pending | |

**Current active phase:** Phase 5.5.1 — Three.js Foundation & Brand Geometry Prototype (Option C — Hybrid Brand Ecosystem) — implemented, pending user visual review (branch `phase-5.5-animation`, uncommitted; verification 39/39 + 18/18 PASS, see `docs/ANIMATION_ARCHITECTURE.md`). Next after sign-off: Phase 5.5.2 (do not implement early). Phase 5.0 is complete (committed `8c2e844`); Phase 5.1 (live Atlas/Zoho credentials) remains deferred.

## Session checkpoints

The project uses a Git checkpoint on branch `phase-4.4-technologies`:

- `1144526` — "Checkpoint: Phase 0-4.3 implementation (approved baseline)" (pre-Phase 4.4).
- `ab15de3` — "Complete Phase 4.4: Technologies page and persistent project documentation" (Phase 4.4 changes).

Session checkpoints (branch `phase-4.6-day2do`):

- `0f98e34` — "Complete Phase 4.6: Day2Do product details page" (session end; Phase 4.6 final refinements + verification, committed documentation).

## Keeping this file current

After every completed phase, add/update the status cell here (see AGENTS.md).
