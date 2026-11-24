<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Focus Owl Tech project instructions (add by dev, enforced from this file)

- **Read before implementation:** always read, in order: `docs/PROJECT_CONTEXT.md` → `docs/DEVELOPMENT_STATUS.md` → `docs/DEVELOPMENT_ROADMAP.md`. Do not start work without them.
- **Update after every completed phase:** after finishing a phase (or a verified checkpoint), update `docs/DEVELOPMENT_ROADMAP.md` (mark phase ✅, set "current active phase") and `docs/DEVELOPMENT_STATUS.md` (files created/modified, design-fidelity notes, verification results, "How to verify", limitations/pending decisions). Append to `docs/export-mapping.md` when new Stitch exports are migrated.
- **Persistent session rules:**
  - At the beginning of a new session, read `docs/PROJECT_CONTEXT.md` → `docs/DEVELOPMENT_STATUS.md` → `docs/DEVELOPMENT_ROADMAP.md` → `docs/SESSION_HANDOVER.md` and verify the actual Git state (`git status`, `git log --oneline -3`) before resuming development.
  - Before ending a development session, update the handover checkpoint (see `docs/SESSION_HANDOVER.md` "Session checkpoint" sections — sections 1–12).
  - Never repeat completed work or start an unapproved phase; the current phase is defined by `docs/DEVELOPMENT_ROADMAP.md`.
- **Workspace-relative paths only:** all paths in docs, comments, and code are relative to the workspace root (e.g., `focus-owl-tech/src/app/technologies/page.tsx`). Never hardcode absolute filesystem paths.
- **Read-only exports:** everything under `focus_owl_tech_*/` and `executive_azure_slate/` is read-only — never modify or regenerate it.
- **Preservation:** do not redesign previously approved pages; do not implement future phases early; see `docs/PROJECT_CONTEXT.md` "Preservation rules".
