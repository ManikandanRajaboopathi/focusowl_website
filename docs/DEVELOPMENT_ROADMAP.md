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
| 4.2 | About page | ✅ Complete | `focus-owl-tech/src/app/about/page.tsx` |
| 4.4 | Technologies page | ✅ Complete | `focus-owl-tech/src/app/technologies/page.tsx`; post-review refinements applied (heading parity verified, topology labels updated) |
| 4.5 | Products page | ✅ Complete | `focus-owl-tech/src/app/products/page.tsx` |
| 4.6 | Day2Do product details page | ✅ Complete | `focus-owl-tech/src/app/products/day2do/page.tsx`; Day2Do full-page desktop visual-review refinements applied (dashboard constrained to Family A 1280px; claims neutralized; early-adopter form updated; verified PASS per `DEVELOPMENT_STATUS.md`) |
| 4.7 | Contact page | ✅ Complete | `focus-owl-tech/src/app/contact/page.tsx`; implemented per `focus_owl_tech_contact_us/code.html`; user visual-review refinements applied (claims neutralized, LinkedIn card removed, availability notice added, verified PASS per `DEVELOPMENT_STATUS.md`) |
| 5 | Functional interactions and contact API | ⏸ Pending | `.env.example` notes Phase 5; **Early access registration API** (recorded from Day2Do visual review): server-side validation, spam protection, rate limiting, durable persistence or confirmed delivery, accurate success/error states |
| 6 | SEO and content consistency — **including unified header branding and navigation consistency across pages** | ⏸ Pending | |
| 7 | Final QA | ⏸ Pending | |
| 8 | Deployment | ⏸ Pending | |

**Current active phase:** Phase 4.7 (implemented, awaiting final sign-off after user visual review).

## Session checkpoints

The project uses a Git checkpoint on branch `phase-4.4-technologies`:

- `1144526` — "Checkpoint: Phase 0-4.3 implementation (approved baseline)" (pre-Phase 4.4).
- `ab15de3` — "Complete Phase 4.4: Technologies page and persistent project documentation" (Phase 4.4 changes).

Session checkpoints (branch `phase-4.6-day2do`):

- `0f98e34` — "Complete Phase 4.6: Day2Do product details page" (session end; Phase 4.6 final refinements + verification, committed documentation).

## Keeping this file current

After every completed phase, add/update the status cell here (see AGENTS.md).
