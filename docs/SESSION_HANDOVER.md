# Session Handover — Focus Owl Tech

Read this at the start of every implementation session. After every completed
phase, an agent must update the persistent docs (see "Persistent doc ritual" below).

## How to start

1. **Read:** `docs/PROJECT_CONTEXT.md` (workspace root of `focus-owl-tech/`), then `docs/DEVELOPMENT_STATUS.md`.
2. **Check state:** run `git status` (project repo: `focus-owl-tech/`) — uncommitted work should match the current phase. Check the current branch: `phase-4.4-technologies` etc.
3. **Verify:** from `focus-owl-tech/`, run `npm run lint`, `npx tsc --noEmit`, `npm run build`. If the dev server is running, confirm routes render (`curl http://localhost:3000/<route>` → 200).
4. **Scope:** follow `docs/DEVELOPMENT_ROADMAP.md` — the current phase only. Never start the next phase early.

## Before writing code

- Read `focus-owl-tech/AGENTS.md` — it is the repo's own rules file (Next.js 16+ conventions: read `node_modules/next/dist/docs/` for API details, `LayoutProps` syntax, etc.).
- Respect preservation rules from `docs/PROJECT_CONTEXT.md` (read-only Stitch exports; no redesign of existing approved pages).
- Check `focus-owl-tech/docs/design-tokens.md` for the approved conflict resolutions (C1–C7) when styling.

## Persistent doc ritual (after every completed phase)

1. Update `docs/DEVELOPMENT_ROADMAP.md` — mark the phase ✅ and set the new "current active phase".
2. Update `docs/DEVELOPMENT_STATUS.md` — add/refresh the phase section: files created/modified, design-fidelity notes, verification results, "How to verify" commands, limitations/pending decisions.
3. Append to `focus-owl-tech/README.md` if needed (setup stays in `README.md`; history goes to the docs above).
4. Extend `focus-owl-tech/docs/export-mapping.md` if new exports were migrated (read-only sources stay under the workspace-root Stitch folders).

## Useful environment notes

- Stitch export folders (read-only): `executive_azure_slate/`, `focus_owl_tech_about_us/`, `focus_owl_tech_services/`, `focus_owl_tech_technologies/`, `focus_owl_tech_contact_us/`, `focus_owl_tech_day2do_product/`, `focus_owl_tech_products_ecosystem/`, `focus_owl_tech_multi_product_ecosystem_home/`.
- App repo: `focus-owl-tech/` — App Router, Next.js 16, TypeScript 5, Tailwind v4.
- Branches: `main` (baseline scaffold), `phase-4.4-technologies`, `phase-4.5-products`, `phase-4.6-day2do` (current development branch).
- Dev server: port 3000; restart it with `npm run dev` if the server from the interrupted session is stale (TurbopackInternalError on all routes — delete `.next/dev/logs/next-development.log` and restart).
- Design tokens: `focus-owl-tech/src/app/globals.css` (`@theme static`) — do not change values unless the approved design docs change first.

## Known quirks

- AdBlock browser extension (ID `eppiocemhmnlbhjplcgkofciiegomcon`) injects `bis_skin_checked` attributes → React dev overlay reports hydration mismatches (pre-existing environment issue; disable the extension or use the extension-free browser profile — verified clean console).
- `focus_owl_tech_technologies/` directory mtime changed during the interrupted session (~Nov 23 21:51); its only file `code.html` is intact.
- `focus-owl-tech/docs/asset-manifest.md` — remote assets with HTTP 403 are documented; do not invent replacements.
- The `/_not-found` route and initial scaffold files exist in the repo; expected.
