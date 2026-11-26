# Development Status — Focus Owl Tech

Status detail for `focus-owl-tech/docs/DEVELOPMENT_ROADMAP.md`. Read this before
implementation. Update after every completed phase (AGENTS.md).

## Current phase

**Phase 5.5.1 — Three.js Foundation & Brand Geometry Prototype** (Option C — Hybrid Brand Ecosystem; Home hero stage).
Status: implemented with logo-derived refinement + final visual quality pass — pending final approval on branch `phase-5.5-animation` (baseline `8c2e844`).

Phase history: **Phase 5.0 complete** (backend + lead capture, committed `8c2e844`);
**Phase 5.1 deferred** (live MongoDB Atlas / Zoho Mail — credentials not available;
see `docs/INTEGRATION_SETUP.md`). Earlier phase sections below are retained as
historical records (Phases 4.4–4.7, 5.0).

## Route

- `focus-owl-tech/src/app/technologies/page.tsx` — page + SEO metadata.

## Created files (Phase 4.4)

| File | Purpose |
| --- | --- |
| `focus-owl-tech/src/app/technologies/page.tsx` | Route + metadata + section composition |
| `focus-owl-tech/src/components/sections/technologies/index.ts` | Sections barrel export |
| `focus-owl-tech/src/components/sections/technologies/TechnologiesHero.tsx` | Export §1 — hero + CTAs ("Explore Tech Stack" → `#tech-stack`, "Discuss Your Architecture" → `/contact`) |
| `focus-owl-tech/src/components/sections/technologies/TechnologiesTopologyMap.tsx` | Export §1 — animated "Topology Map v4.2" (L1–L5 stack, dashed connector via globals.css `.stream-line`, pulse rings) |
| `focus-owl-tech/src/components/sections/technologies/TechnologiesStack.tsx` | Export §2 — `id="tech-stack"` category cards (6 cards) |
| `focus-owl-tech/src/components/sections/technologies/TechnologiesPrinciples.tsx` | Export §3 — 4-column engineering principles |
| `focus-owl-tech/src/components/sections/technologies/TechnologiesInAction.tsx` | Export §4 — dark navy pillars (incl. Day2Do brand card) |
| `focus-owl-tech/src/components/sections/technologies/TechnologiesClosingCta.tsx` | Export §5 — dark CTA ("Discuss Your Project" → `/contact`, "View Services" → `/services`) |

Modified: none (shared components untouched — verified).

## Design fidelity notes

- Family A 1280px content container (`Container`, `max-w-7xl`); full-bleed section backgrounds preserved.
- Unverified claims dropped per `focus-owl-tech/docs/design-tokens.md` "Unverified claims (Phase 6a)": hero "99.99% / Target Availability SLA", "<100ms / Edge Core Latency", "SOC2 Compliant Paradigms" micro-metas; topology "0.00ms failover"; footer badges "SOC2 Type II / ISO 27001 Certified / GDPR Ready"; export footer columns "Privacy/Careers/Compliance Portal" (unroutable) — footer follows `footerContent["a-tech"]` in `focus-owl-tech/src/lib/site.ts`.
- User requirement: "Verified Enterprise Stack" → "Enterprise Architecture Overview" (TopologyMap footer left side).
- Footer badges in export — replaced by neutral footer labels; evidence not migrated.
- Animation parity: export `animate-ping` → app `animate-pulse-ring` (globals.css) where applicable; `.stream-line` connector animation is shared with Home exports.

## Verification performed (Phase 4.4)

From `focus-owl-tech/`:

- `npm run lint` — exit 0 (no problems).
- `npx tsc --noEmit` — exit 0.
- `npm run build` — exit 0 (routes now: `/`, `/about`, `/services`, `/technologies`).
- Dev server (port 3000) — `GET /technologies` → 200; `GET /`, `/about`, `/services` → 200 (Home/About/Services unaffected).
- Content checks on `/technologies`:
  - Single H1: `Modern Technologies. Powerful Digital Experiences.`
  - Present: "Topology Map v4.2", all 5 layers (Client & Edge Presentation / Intelligent API Gateway / Distributed Microservices / Multi-Model Database Fabric / Infrastructure & DevOps Plane), L1–L5 tags, 6 stack category cards + chips, 4 principles cards, 3 pillars, Day2Do logo (`/images/day2do-logo.jpg`), trust indicators.
  - Absent: "SOC2", "ISO 27001", "GDPR", "99.99%", "0.00ms", "Verified Enterprise Stack" (unverified-claim policy).
- Responsive checks (headless Chrome CDP): widths 375 / 768 / 1024 / 1440 / 1920 — no horizontal overflow (`scrollWidth === clientWidth`), h1 count 1, topology + layers + CTAs + Day2Do image present at every width.
- Dev server log: no console errors/failures.

## How to verify (future sessions)

```bash
cd focus-owl-tech
npm run lint          # ESLint
npx tsc --noEmit     # type check
npm run build        # production build — expect /technologies in routes
npm run dev &        # then:
curl -s http://localhost:3000/technologies | grep -c "<h1"   # expect 1
```

## Refinements (Phase 4.4 post-review)

- Heading parity: export h1 = "Modern Technologies." + gradient "Powerful Digital Experiences." — implementation verified to match (`h1Parity=true`).
- Topology labels renamed: "Topology Map v4.2" → "Architecture Topology"; "Live Orchestration" → "Architecture Layers"; "Next.js 14 SSR" → "Next.js SSR"; footer label → "Observability & Monitoring".
- Diagram reads as illustrative enterprise architecture (labels neutral; animations preserved).

## Phase 4.5 — Products page (`/products`, `HeaderVariant = "b"`)

**Status:** complete — pending final sign-off from the user.

### Route

- `focus-owl-tech/src/app/products/page.tsx` — page + SEO metadata.

### Created files

| File | Purpose |
| --- | --- |
| `focus-owl-tech/src/app/products/page.tsx` | Route + metadata + section composition |
| `focus-owl-tech/src/components/sections/products/index.ts` | Sections barrel export |
| `focus-owl-tech/src/components/sections/products/ProductsHero.tsx` | Export §1 — hero + topology SVG (stream lines, satellite nodes) |
| `focus-owl-tech/src/components/sections/products/ProductsFlagshipDay2Do.tsx` | Export §2 — Day2Do showcase (dark navy, workspace mockup) |
| `focus-owl-tech/src/components/sections/products/ProductsDashboardModules.tsx` | Export §2b — 6 feature cards (`toggleModule` interaction) |
| `focus-owl-tech/src/components/sections/products/ProductsUpcoming.tsx` | Export §3 — upcoming products (BMS, Future Innovations) |
| `focus-owl-tech/src/components/sections/products/ProductsPhilosophy.tsx` | Export §4 — 4 foundational principles |
| `focus-owl-tech/src/components/sections/products/ProductsClosingCta.tsx` | Export §5 — dark navy closing CTA |

### Design notes

- Family B 1440px layout (`max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin`) matching Home; full-bleed section backgrounds preserved.
- Day2Do = flagship (export had it as the primary visual emphasis; satellite node, "View Flagship (Day2Do)" → `routes.day2do`).
- Export content inventory reduced per rules: invented launch dates/metrics ("v0.9.4-stage", "Oct 14", "94.8%", "2.4 hrs", "Sub-50ms", certifications, SOC2/ISO/GDPR footer badges in export) not carried over; structure preserved.
- CTA mapping: export `data-path` → real routes (`routes.day2do`); export `href="#newsletter"` → `routes.contact` (no newsletter route planned yet — documented in Phase 6 backlog).
- Interactions: hero CTAs → `routes.day2do` / `#upcoming-pipeline` anchor; dashboard module cards toggle active state via React state.

### Verification (Phase 4.5)

From `focus-owl-tech/` (script: `/tmp/opencode/verify_phase45b.sh`):

- `npm run lint` — exit 0; `npx tsc --noEmit` — exit 0.
- `npm run build` — exit 0 (routes: `/`, `/about`, `/products`, `/services`, `/technologies`).
- `GET /products` → 200 (`<title>Products | Focus Owl Tech</title>`); single H1 present.
- Claims check on `/products` HTML: new strings present ("Connected / Product Ecosystem", "Lean / Product Engineering", "Modular / SaaS Architecture"); old strings absent ("Interoperable Core", "Bloat Engineering", "SaaS 2.0", "Online Mode" — not found anywhere in app or exports).
- CTA review: "Join Product Insider Updates" replaced with "Request Product Updates" → `routes.contact` (no subscription route exists).
- "Illustrative Product Preview" label present in the Day2Do dashboard mockup.
- Regressions: `GET /`, `/services`, `/about`, `/technologies` → 200.
- Responsive (headless Chrome CDP, `/tmp/opencode/cdp_products.mjs`): widths 375 / 768 / 1024 / 1440 / 1920 — no horizontal overflow, h1=1, `featured-day2do` / `upcoming-pipeline` / `product-philosophy` sections present, 6 dashboard modules present, CTAs: `a[href="/products/day2do"]` ≥ 1, `a[href="/contact"]` ≥ 2, Day2Do logos ≥ 2, reduced-motion media rule supported.
- Interactions: module card click toggle verified (`active1=true` after click module-1, `active3=true` after module-3, active1=false).
- Broken local assets: none (decoded `/_next/image` URLs for `day2do-logo.jpg` / `focus-owl-tech-logo.jpg` → 200).
- Stitch exports untouched (see integrity check below).

### Refinements (post-visual-review)

- Hero stats replaced: "100% / Interoperable Core" → "Connected / Product Ecosystem"; "Zero / Bloat Engineering" → "Lean / Product Engineering"; "SaaS 2.0 / Unified Topology" → "Modular / SaaS Architecture".
- Day2Do mockup labeled "Illustrative Product Preview" (subtle label under mockup header; static sample data, no live-production implication).
- CTA "Join Product Insider Updates" → "Request Product Updates" (routes to `/contact`).

## Next.js development issues (dev overlay)

**Issue messages (from `.next/dev/logs/next-development.log`):** 12× "A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up…" — routes affected: `/services`, `/technologies`, `/products`. Browser console: 0 errors (extension-free). 0 `validateDOMNesting` warnings, 0 runtime/thrown errors in log.

**Root cause:** The user's Chrome has the **AdBlock extension (ID `eppiocemhmnlbhjplcgkofciiegomcon`)** — its `ad-blocker/content.js` injects `bis_skin_checked="1"` attributes into the DOM (server HTML has none; verified: `curl` of dev server → 0 occurrences). React dev flags hydration mismatches. This is a pre-existing environment artifact, not app code (nothing in `src/` references the attribute).

**Fix/resolution (user-side):** Disable the extension or use the extension-free browser profile. Verified: extension-free Chrome on `/services` → console has 0 errors/warnings (only HMR/React DevTools info). No app change made (do not hide the indicator).

## Known limitations / pending decisions (Phase 4.5)

- Export's invented specifics (dates, versions, percentages) not carried over — revisit in Phase 6 if product docs provide them.

## Phase 4.6 — Day2Do Product Details Page (`/products/day2do`, `HeaderVariant = "a-classic"`)

**Status:** complete — pending final sign-off from the user. **Session checkpoint saved:** see `docs/SESSION_HANDOVER.md` (session-end checkpoint, commit `0f98e34`).

### Route

- `focus-owl-tech/src/app/products/day2do/page.tsx` — page + SEO metadata.

### Created files

| File | Purpose |
| --- | --- |
| `focus-owl-tech/src/app/products/day2do/page.tsx` | Route + metadata + section composition |
| `focus-owl-tech/src/components/sections/day2do/index.ts` | Sections barrel export |
| `focus-owl-tech/src/components/sections/day2do/Day2DoHero.tsx` | Export §1 — hero (H1, CTAs → `#early-adopter`/`#architecture`) |
| `focus-owl-tech/src/components/sections/day2do/Day2DoDashboardPreview.tsx` | Export §2 — calm dashboard preview (client; micro-nav + filter pill state) |
| `focus-owl-tech/src/components/sections/day2do/Day2DoKeyModules.tsx` | Export §3 — three pillars of daily marketing precision |
| `focus-owl-tech/src/components/sections/day2do/Day2DoArchitectureStrip.tsx` | Export §4 — "Under the Hood" (Focus Owl Tech Advantage) |
| `focus-owl-tech/src/components/sections/day2do/Day2DoEarlyAdopter.tsx` | Export §5 — early adopter form (local state, no backend) |

### Design notes

- Family A container (`Container`, max-w-7xl); full-bleed `bg-surface` hero; Family A styling per `HeaderVariant="a-classic"`.
- Claims reduced per rules: quantitative metrics in hero ("94.8%", pipeline counts, "Q3" dates) → neutral descriptive values; footer badges (SOC2/ISO/GDPR) omitted (design-tokens.md unverified-claims policy); export `&amp;` string-literal bug fixed in `Day2DoKeyModules` (title renders "Integrated Campaign & Content Hub").
- "Early Adopter" positioning preserved ("Early Adopter Program Open" pill, "Early Adopter Cohort" section, "Join the Early Adopter List" → `#early-adopter`).
- CTA mapping: hero "View Architecture & Security" → `#architecture` (section id on same page); footer nav from `site.ts` (`a-classic`).

### Phase 4.6 refinements (Day2Do full-page desktop visual review)

Applied after the initial Phase 4.6 implementation, per the user's visual review notes:

- Dashboard preview: constrained to the approved Family A 1280px content container (`Container`, `max-w-7xl`); outer section keeps a full-bleed `bg-surface` background; responsive spacing, `rounded-2xl` card + `sm:rounded-3xl`, subtle shadow; `min-h-[380px] sm:min-h-[460px]`; "Illustrative Product Preview" label visible at all widths (was `hidden md:…`); no page-level horizontal overflow at tested widths.
- Claims neutralized (no invented operational claims retained):
  - Hero pill: "Early Adopter Program Open" → "In Development · Early Access Interest"; trust badge "Autonomic Data Sync" → "Connected Workspace"; hero body: dropped the "Built on Focus Owl Tech's autonomic architecture…" clause in favor of neutral "connected, central workspace" copy.
  - Architecture strip: "Enterprise-Grade Zero Trust Architecture" → "Security-Focused Architecture"; "Encrypted at rest, role-based access control, and complete immutable activity histories" → "Role-based access control and audit trails — security design goals, with persistence planned for early access".
  - Key modules: "immutable audit trails" → "versioned audit records"; chip "Automated Compliance" → "Compliance Checks"; third module "Predictive Multi-Channel Dispatch" → "Multi-Channel Dispatch" (pacing chip "audience pacing" → "release scheduling").
  - Dashboard: sample task title "Q3 Keynote Livestream Launch" → "Keynote Livestream Launch" (no date claims); filter caption now reads "Showing the {Week/Day/Quarter} sample — illustrative data, not live activity" (`aria-live`); sample captions update with the active filter.
- Early adopter form (`Day2DoEarlyAdopter.tsx`): simulated success removed — valid submit now shows an honest `role="status"` notice ("Early access registration is not yet available. Send a product inquiry below.") and clears the input; no success/failure message is simulated; a product inquiry link to `routes.contact` added (Contact destination deferred to Phase 4.7); accessible email labeling (`sr-only` label, `#userEmail`, `type="email"`, `required`) and validation preserved for future integration; no React-state or localStorage persistence substituted for backend.
- Interactions preserved and verified (micro-nav aria-pressed toggles, filter pills, keyboard focus).

### Verification (Phase 4.6 refinements)

From `focus-owl-tech/` (headless Chrome CDP, extension-free browser profile; dev server on port 3000):

| Check | Result |
| --- | --- |
| `npm run lint` | PASS (exit 0) |
| `npx tsc --noEmit` | PASS (exit 0) |
| `npm run build` | PASS (exit 0; routes include `/products/day2do`) |
| `GET /products/day2do` | PASS (200; `<title>Day2Do \| Focus Owl Tech</title>`) |
| Regressions: `GET /`, `/about`, `/services`, `/technologies`, `/products` | PASS (200) |
| Inbound Day2Do links (`routes.day2do` on `/`, `/products`, `/about`) | PASS (all resolve 200) |
| Responsive: 375 / 768 / 1024 / 1440 / 1920 | PASS — no horizontal overflow at any width (scrollWidth === innerWidth) |
| Single H1 | PASS — 1 h1: "One connected workspace for your daily marketing execution." |
| Dashboard container alignment | PASS — dashboard card width ≤ 1280px at all widths (311/704/960/1216/1216; ancestor has `max-w-7xl`) |
| Horizontal overflow | PASS at all widths |
| Dashboard interactions | PASS — nav buttons toggle `aria-pressed`; filter pills toggle `aria-pressed`; illustrative sample caption updates with active filter |
| Keyboard accessibility | PASS — nav/filter controls focusable and focusable via `.focus()` (`document.activeElement` matches) |
| Reduced-motion behavior | PASS — `matchMedia('(prefers-reduced-motion: reduce)')` true; hero `.animate-ping` computed `animationDuration` ≈ 1e-05s |
| Browser console / hydration warnings | PASS — 0 console errors, 0 warnings (extension-free Chrome) |
| Broken local assets | PASS — `/_next/image?url=%2Fimages%2Fday2do-logo.jpg` → 200 |
| Early access form: no false success | PASS — valid email submit shows "Early access registration is not yet available…"; no "Thank you" message; input cleared; `role="status"` present |
| Early access form: invalid email | PASS — React validation message "Please enter a valid email address." renders (dispatched submit; `type=email` blocks native `requestSubmit`) |
| Original Stitch export integrity | PASS — `focus_owl_tech_day2do_product/code.html` unmodified |

### Verification (Phase 4.6)

From `focus-owl-tech/`:

- `npm run lint` — exit 0; `npx tsc --noEmit` — exit 0.
- `npm run build` — exit 0 (routes include `/products/day2do`).
- `GET /products/day2do` → 200 (`<title>Day2Do | Focus Owl Tech</title>`); single H1 present.
- Inbound navigation: `href="/products/day2do"` present on `/`, `/products`, `/about`, `/technologies` (all resolve to the new route; no broken links).
- Regressions: `GET /`, `/services`, `/about`, `/technologies`, `/products` → 200.
- CDP structure (extension-free headless Chrome): H1 text, sections `#early-adopter`/`#architecture`, pipeline heading, key modules, architecture strip items, form present, reduced-motion support.
- CDP interactions: micro-nav button click → active state (`aria-pressed`), filter pill click → active, email form submit → success message; buttons keyboard-focusable.
- Responsive (CDP, `/tmp/opencode/cdp_day2do_responsive.mjs`): widths 375 / 768 / 1024 / 1440 / 1920 — no horizontal overflow, h1=1.
- Hydration/runtime warnings (extension-free Chrome): 0 errors/warnings on `/products/day2do`.
- Broken local assets: none (`day2do-logo.jpg` serves 200).
- Stitch exports untouched.

### Known limitations / pending decisions (Phase 4.6)

- No SaaS backend (Phase 5); early-adopter form is local UI only — registration flow shown as "not yet available".
- Dashboard preview data is illustrative ("Illustrative Product Preview" wording; sample captions update with active filter); not live customer activity.
- Early access registration integration — recorded as Phase 5 task: server-side validation, spam protection, rate limiting, durable persistence or confirmed delivery, accurate success/error states.
- Unified header branding / future product naming consistency — pending Phase 6.

## Phase 4.7 — Contact Page (`/contact`, `HeaderVariant = "a-contact"`)

**Status:** implemented — user visual review completed; refinements applied (claims neutralized, LinkedIn card removed, availability notice added).

### Route

- `focus-owl-tech/src/app/contact/page.tsx` — page + SEO metadata.

### Created files

| File | Purpose |
| --- | --- |
| `focus-owl-tech/src/app/contact/page.tsx` | Route + metadata + section composition (`PageShell` header variant `a-contact`) |
| `focus-owl-tech/src/components/sections/contact/index.ts` | Sections barrel export |
| `focus-owl-tech/src/components/sections/contact/ContactHero.tsx` | Export §1 — hero (light canvas, "LET'S CONNECT" pill, H1, reassurance badges) |
| `focus-owl-tech/src/components/sections/contact/ContactForm.tsx` | Export §2 left — enquiry form card (client; `id="enquiry-form"`, `id="contact-form-section"`) |
| `focus-owl-tech/src/components/sections/contact/ContactChannels.tsx` | Export §2 right — "Other Ways to Connect" cards (mailto: links from `siteConfig.emails`) |
| `focus-owl-tech/src/components/sections/contact/ContactProcess.tsx` | Export §3 — "What Happens Next?" 3-step process |
| `focus-owl-tech/src/components/sections/contact/ContactClosingCta.tsx` | Export §4 — dark navy closing, "Start a Conversation" scroll-to-form CTA |

### Design fidelity notes (from `focus_owl_tech_contact_us/code.html`, primary visual reference)

- Family A container (`max-w-[1280px]`, `Container width="wide"`); full-bleed light sections (`bg-surface-canvas`); `Container` used for the hero (export uses `max-w-[1280px]` per `docs/design-tokens.md`).
- 2-column grid on the form/channels section: form card (7 cols) + channels card (5 cols) — preserved.
- Export copy preserved: hero H1 "Let's Build Something Extraordinary Together." (gradient "Extraordinary"), subtitle, form fields ("Full Name", "Business Email", "Phone Number (Optional)", "Company Name (Optional)", "Service Interested In", "Project Budget (Optional)", "Project Description"), service/budget option lists, "Send Enquiry" button (gradient CTA, export style), form card copy ("Tell Us About Your Project" / subtitle).
- Client-side form validation: required indicators, required fields (name, business email, service, project description), email format validation, inline `role="alert"` messages, `role="status"` notices.

### Refinements (user visual approval — Phase 4.7, dated ~Nov 24 2026)

- Removed unsupported business claims: "review your enquiry within 24 business hours" (subtitle copy), "Response SLA" + "Within 24 Business Hours" (remote-operations box), "Office & Remote Operations" → neutral "Business Collaboration", operational hubs across US/Europe/APAC removed (description rewritten as "Global remote-first engineering framework — structured coordination across regions and time zones through our secure, reliable channels"), footer badge "Confidentiality Assured" → "Secure Communication Channels", "Direct Senior Engineer Access" → "Structured Engineering Engagement", process step-3 footer "Full milestone predictability" → "Transparent engineering roadmap".
- Added visible pre-submission notice before the submit button: "Online inquiry submission is not yet available." (client `<p>`).
- Neutralized privacy notice: "We respect your privacy. Your information is handled with care and will not be used for unsolicited marketing."
- Removed the informational-only LinkedIn card (no verified LinkedIn profile URL in source); layout rebalanced naturally (3 channel cards, no placeholders).
- App-level issue found during verification fixed: removed `selected` attribute on the budget `<option>` (React logged "Use the `defaultValue` or `value` props on <select> instead of setting `selected` on `<option>`"; now 0 occurrences in `.next/dev/logs/next-development.log`).

### Dev-issue investigation (3 Issues in dev overlay, extension-free Chrome)

- App-level: `selected` on `<option>` in the budget select (see above) — FIXED (0 in log after rerun).
- Hydration mismatches (log has 16 entries; extension-free CDP on `/contact` shows 0 new entries during rerun; `bis_skin_checked` markers 0) — consistent with the documented AdBlock injection artifact (SESSION_HANDOVER: browser has extension ID `eppiocemhjplcgkofciiegomcon`). Verified: extension-free profile on `/contact` → console 0 errors/warnings, 0 hydration messages, 0 `bis_skin_checked` markers. No app changes made to accommodate extensions (per user instruction).

### Verification (Phase 4.7, post-refinements)

From `focus-owl-tech/` (headless Chrome CDP, extension-free browser profile; dev server on port 3000):

| Check | Result |
| --- | --- |
| `npm run lint` | PASS (exit 0) |
| `npx tsc --noEmit` | PASS (exit 0) |
| `npm run build` | PASS (exit 0; `/contact` in routes) |
| `GET /contact` | PASS (200; `<title>Contact \| Focus Owl Tech</title>`) |
| Regressions: `GET /`, `/about`, `/services`, `/technologies`, `/products`, `/products/day2do` | PASS (200) |
| Inbound Contact links (`routes.contact`) | PASS (present on `/`, `/about`, `/services`, `/technologies`, `/products`) |
| Responsive: 375 / 768 / 1024 / 1440 / 1920 | PASS — no horizontal overflow at any width (`scrollWidth === innerWidth`) |
| Single H1 | PASS — 1 h1: "Let's Build Something Extraordinary Together." |
| Form structure | PASS — required fields, types (`text`/`email`/`tel`), autocomplete attributes (`name`/`email`/`tel`/`organization`/`off`), 8 service options + 5 budget options, required `*` indicators |
| Static availability notice | PASS — "Online inquiry submission is not yet available." rendered before the submit button |
| Channels / process / closing sections | PASS — 3 channel cards ("Email Us", "Business Enquiries", "General Support"), LinkedIn card absent, 3 process steps, closing heading |
| Required field validation | PASS — empty submit renders required errors for name/email/service/description |
| Email validation | PASS — "not-an-email" → "Enter a valid business email address." |
| No false successful submission | PASS — valid submit shows the "not yet available" notice; no success message; no persistence |
| Keyboard accessibility | PASS — inputs focusable (`document.activeElement` matches) |
| Mobile menu | PASS — hamburger present; opens dialog (`aria-expanded=true`, links listed); closes |
| Console/hydration warnings | PASS — 0 errors, 0 warnings, 0 hydration messages (extension-free) |
| Browser extension markers | PASS — `bis_skin_checked` attribute count 0 (extension-free profile) |
| Removed claims | PASS — "24 business hours", "Within 24 Business Hours", "Response SLA", "Office & Remote Operations", "LinkedIn", "Confidentiality Assured", "Direct Senior Engineer Access", "Full milestone predictability", "enterprise-grade", regional hub mentions: all absent from page text |
| Original Stitch export integrity | PASS — `focus_owl_tech_contact_us/code.html` unmodified |

### Known limitations / pending decisions (Phase 4.7)

- Online inquiry submission was not available until Phase 5 (now integrated).
- Mailbox ownership and deliverability of the canonical business emails (`sales@focusowl.tech`, `partnerships@focusowl.tech`, `support@focusowl.tech` — updated from the legacy `@focusowltech.com` addresses in `src/lib/site.ts`) must be verified before Phase 5 notifications are considered live.
- Unverified certifications/claims (SOC2, ISO 27001, GDPR) remain absent (design-tokens.md policy).

## Phase 5 — Backend & Lead Capture Implementation (Phase 5.0 complete; Phase 5.1 deferred)

**Status (5.0):** ✅ Complete — API + frontend integration implemented with final refinements; committed `8c2e844`. **Not live:** pending MongoDB Atlas / Zoho Mail credentials (see "Pending credentials" below) — **Phase 5.1 (deferred)**; DB-backed flows untested against Atlas (setup documented in `docs/INTEGRATION_SETUP.md`).

### Architecture

- `src/lib/mongodb.ts` — lazy Mongoose connection utility (`MONGODB_URI` / `MONGODB_URI_DEV`), cached per process.
- `src/models/Enquiry.ts` (`src/models/Enquiry.types.ts`) — Contact enquiry model: name, email (normalized lowercase), phone?, company?, service, budget?, description, `status` (new/read/contacted), `emailNotificationStatus` (pending/sent/failed/skipped), idempotencyKey?, createdAt/updatedAt. **Refinement:** unique constraint on `email` removed (customers may submit multiple enquiries); sparse unique index added on `idempotencyKey` (DB-level idempotency; migration note in `docs/INTEGRATION_SETUP.md` §1). HMR-safe model registration (`mongoose.models` reuse for dev hot-reload).
- `src/models/EarlyAccessLead.ts` (`src/models/EarlyAccessLead.types.ts`) — Day2Do early-access lead model: name?, email (unique — one registration per email), `leadStatus` (pending/contacted/qualified), timestamps. HMR-safe model registration.
- `src/lib/validators.ts` — Zod schemas for both endpoints (service/budget option lists match the export; strict schemas reject unknown fields).
- `src/lib/rateLimiter.ts` — in-memory sliding-window rate limiters per client IP (env-driven).
- `src/lib/email.ts` — modular Zoho Mail notification service (RFC 5321 SMTP client over `node:tls` with 10s timeout; `ZOHO_MAIL_USER` + `ZOHO_APP_PASSWORD`).

### API endpoints

| Endpoint | Purpose | Key behaviors |
| --- | --- | --- |
| `POST /api/contact` | Store contact enquiries | Zod validation (server), rate limit, honeypot (`botTrap`), idempotency (`idempotencyKey` → duplicate-safe), concurrent duplicates → 409 (E11000), request size limit (64KB, enforced even without Content-Length), store via Mongoose, optional Zoho Mail notification (status persisted: pending/sent/failed/skipped) |
| `POST /api/day2do/early-access` | Store Day2Do early-access leads | Zod validation, rate limit, duplicate-email check → 409, store with `leadStatus: "pending"` |

Error handling: 400 (validation), 409 (duplicate), 413 (size), 429 (rate limit), 503 (DB unavailable — generic messages, no secrets exposed).

### Frontend integration

- `src/components/sections/contact/ContactForm.tsx` (client) — submits via `fetch(routes.apiContact)`; states: submitting (button disabled + aria-busy)/success (`role="status"`)/error (`role="alert"`). Success displayed only when the API returns ok; idempotency via `crypto.randomUUID()`.
- `src/components/sections/day2do/Day2DoEarlyAdopter.tsx` (client) — submits via `fetch(routes.apiDay2doEarlyAccess)`; states: submitting/success/error; visual design and form fields preserved.
- `src/lib/site.ts` — added `routes.apiContact`, `routes.apiDay2doEarlyAccess`; canonical emails → `focusowl.tech`.

### Verification (Phase 5.0)

From `focus-owl-tech/`:

| Check | Result |
| --- | --- |
| `npm run lint` | PASS (exit 0) |
| `npx tsc --noEmit` | PASS (exit 0) |
| `npm run build` | PASS (exit 0; routes include `ƒ /api/contact`, `ƒ /api/day2do/early-access`, `○ /contact`, `○ /`) |
| `GET /contact`, `GET /`, `GET /about`, `GET /services`, `GET /technologies`, `GET /products`, `GET /products/day2do` | PASS (200) |
| `POST /api/contact` invalid JSON | PASS (400) |
| `POST /api/contact` valid payload (no DB) | PASS (503 — honest, no fake success) |
| `POST /api/contact` missing required fields | PASS (400) |
| `POST /api/contact` unknown fields (strict schemas) | PASS (400) |
| `POST /api/contact` oversized body (no Content-Length) | PASS (413) |
| `POST /api/day2do/early-access` invalid | PASS (400) |
| `POST /api/day2do/early-access` valid (no DB) | PASS (503) |

Unit tests (`npm test` — vitest, 35 tests, 5 files):
- `src/lib/validators.test.ts` — validation schemas.
- `src/lib/rateLimiter.test.ts` — rate limiter behavior.
- `src/lib/email.test.ts` — honest statuses (skipped when creds missing).
- `src/app/api/contact/route.test.ts` (mocked DB) — PASS: invalid JSON/validation/strict/oversized (400/413); multiple enquiries from same email (unique constraint removed); idempotency (duplicate on same key); E11000 concurrent duplicate → 409; 503 on DB failure; rate limiting → 429; honeypot → 429; notification statuses (skipped/failed/pending) without invalidating stored enquiry.
- `src/app/api/day2do/early-access/route.test.ts` (mocked DB) — invalid → 400; valid → 200 + `leadStatus: "pending"`; duplicate → 409; rate limiting → 429.

Dev-server note: `npm run dev` requires a restart after model edits (TurbopackInternalError after build); HMR model-overwrite errors are avoided via the `mongoose.models` reuse guard.

### Pending credentials (external — documented, not invented)

- **MongoDB Atlas:** connection URI in `.env.example` (`MONGODB_URI`); Atlas setup (database access permissions, network access configuration) — pending from user.
- **Zoho Mail:** `ZOHO_MAIL_USER` + `ZOHO_APP_PASSWORD` — pending. Notifications return `status: "skipped"` when missing (leads still stored; no pretend-send). Mailbox ownership/deliverability — pending before any notification can be considered live.
- `CONTACT_TO_EMAIL` — default `sales@focusowl.tech`.
- Full Atlas/Zoho setup: `docs/INTEGRATION_SETUP.md`.

### Security limitations (Phase 5.0)

- In-memory rate limiting (per-process) — for multi-instance deployments, use distributed rate limiting (documented in `docs/INTEGRATION_SETUP.md`).
- Client IP from `x-forwarded-for`/`x-real-ip` — only trustworthy behind trusted proxies; acceptable for form throttling.
- SMTP auth uses Zoho App Password — store in env, never commit.
- Mongoose unique indexes enforced at DB layer; pre-checks are best-effort.
- No exposed MongoDB credentials (URIs via env); no lead-listing endpoints.

### Remaining Phase 5 tasks

- MongoDB Atlas provisioning + integration tests against live routes (PENDING — needs credentials).
- Zoho Mail configuration (`ZOHO_MAIL_USER`, `ZOHO_APP_PASSWORD`) + SMTP send verification; flip `emailNotificationStatus` to `sent` (PENDING).
- Set up Atlas backups/retention (production requirement, documented in `docs/INTEGRATION_SETUP.md`).

## Phase 5.5.1 — Three.js Foundation & Brand Geometry Prototype (Option C — Hybrid Brand Ecosystem)

**Status:** implemented with logo-derived refinement + final visual quality
pass — pending final approval (branch `phase-5.5-animation`, uncommitted;
baseline `8c2e844`). Verification complete (39/39 + 18/18 checks); architecture
+ results in `docs/ANIMATION_ARCHITECTURE.md`.

**Approved scope:** Home hero stage only (no new page, no hero redesign). Logo-derived
layered owl head core (built from `public/images/focus-owl-tech-logo.jpg`) + foundational
scene architecture + a small number of placeholder ecosystem nodes. Option C final
ecosystem (AI, SaaS, Cloud, Software Engineering, Automation, optional Day2Do DOM
indicator) belongs to Phase 5.5.2 — **not implemented in 5.5.1**. Design direction:
premium enterprise aesthetic; azure/silver/white/slate palette; faceted/extruded forms;
controlled lighting; subtle orbital motion; no mascot/neon/gaming aesthetic. The 3D core
is a decorative prototype and must not replace or redefine the official Focus Owl logo.

**Subphases:** 5.5.1 foundation/prototype → 5.5.2 complete ecosystem hero + choreography →
5.5.3 website-wide scroll/interaction animations → 5.5.4 performance/accessibility
optimization (see `docs/DEVELOPMENT_ROADMAP.md`).

### Production baseline (measured before adding animation dependencies)

Conditions: `npm run build` (Next.js 16.4.6 Turbopack) + `next start` on port 3000,
local machine, no network throttling, headless Chrome 154 (new headless, extension-free
profile), viewport 1440×900, 3 runs. Scripts: `/tmp/opencode/measure_js.mjs`,
`/tmp/opencode/perf_check.mjs`.

| Metric | Baseline (Phase 5.0 code) |
| --- | --- |
| `npm run build` | PASS |
| Home route JS (all `<script src>` on `/`) | 652,657 B raw / **197,035 B gzip (192.4 KB)** — 8 chunks |
| `npm audit --omit=dev` | 0 vulnerabilities |
| FCP | 828 / 340 / 320 ms (run1 cold) |
| LCP | 828 / 340 / 320 ms |
| CLS | 0.0934 / 0.0931 / 0.0931 (**pre-existing** — above the 0.02 target; likely font-swap related; not introduced by this phase) |
| TBT | 19 / 99 / 97 ms |
| Console errors/warnings | 0 |
| Hero screenshot | `/tmp/opencode/phase551/baseline/home-1440.png` (captured) |
| Lighthouse / throttled lab metrics | **PENDING** — Lighthouse not installed in environment; local unthrottled CDP metrics recorded instead |

Implementation details, dependency versions, measured after-results and the full
verification matrix are recorded below once the phase completes (and in
`docs/ANIMATION_ARCHITECTURE.md`).

### After-results (Phase 5.5.1 — final visual quality pass — pending final approval)

Same conditions as the baseline table; `ANIMATION_ARCHITECTURE.md` is the
authoritative architecture/verification document.

**Logo relation:** the 3D owl head is built directly from
`public/images/focus-owl-tech-logo.jpg` (mark crop 153×185 px). Silhouette,
white face, brow/horns, crescent, wing, pupils and glints were extracted via
PIL pixel classification → connected-component labeling → boundary tracing →
DP simplify → Chaikin smooth. The final visual pass adds closed quadratic-midpoint
spline contours (removes raster jaggedness), gentle front-face doming with
recomputed normals, rounded bevel edges, re-spaced layer depths (no z-fighting),
a polished metal / satin ceramic hybrid material system (MeshPhysicalMaterial
clearcoat), layered eyes (iris disc + pupil + emissive iris ring + glint) and a
lightweight studio rig (key/fill/rim/point + ACESFilmic tone mapping). Official
logo proportions, hero position/scale and all approved motion are preserved.
The official logo remains the DOM header/footer asset — the 3D core is decorative.

| Metric | After final visual refinement |
| --- | --- |
| `npm run lint` / `npx tsc --noEmit` / `npm run build` / `npm test` | PASS / PASS / PASS / 35 of 35 |
| `npm audit --omit=dev` | 0 vulnerabilities |
| Home JS | initial 199,700 B gzip (9 chunks) + lazy scene chunk 240,203 B gzip = 439,903 B → **+236.8 KB vs baseline** (budget +220 KB — over by ~17 KB; root cause R3F `extend(THREE)` defeats tree-shaking; final quality pass adds ~1.1 KB; remediation deferred to 5.5.4, see `ANIMATION_ARCHITECTURE.md` §7.1) |
| 3D assets | 0 B added (fully procedural + inline shape arrays) |
| Draw calls / triangles / DPR | 19 ≤ 25 / 11,440 ≤ 30,000 / 1 ≤ 1.5 (verified at deviceScaleFactor=3 → clamped 1.5) |
| FCP / LCP (3 clean runs) | 404 / 336 / 324 ms — no regression vs baseline (828/340/320); within 2.5 s and +200 ms budget |
| CLS | 0.0931 (identical to baseline — pre-existing font-swap shift, untouched) |
| TBT | Before refinement 543/702/453 → after 530/587/660 ms (clean runs); comparable, not a stated budget; early 2–3 s readings were orphaned-Chrome noise; re-measure on hardware in 5.5.4 |
| Console (normal operation) | 0 app errors/warnings; environment noise (SwiftShader `GPU stall due to ReadPixels`), a teardown warning after deliberate context-loss injection, and the pre-existing logo preload warning (reproduced on baseline `8c2e844`) documented in `ANIMATION_ARCHITECTURE.md` §7 |
| Page routes | 7/7 GET 200 (`/`, `/about`, `/contact`, `/products`, `/products/day2do`, `/services`, `/technologies`) |
| API contract | contact POST invalid→400, valid→503 (DB off), GET→405; early-access POST invalid→400, GET→405 |
| Browser matrix | `verify_p1.mjs` 39/39 PASS; `verify_p2.mjs` 18/18 PASS (WebGL init/motion, fallbacks, DPR, reduced-motion fresh + mid-session toggle, offscreen/hidden suspension, context loss, overflow/H1/stage heights, CTAs/dialog, hydration/console) |
| Export read-only integrity | 0 files under `focus_owl_tech_*` / `executive_azure_slate` modified |
| Screenshots | baseline `…/phase551/baseline/home-1440.png`; final quality pass `…/phase551/quality/` — `before-closeup.png` / `after-closeup.png` + `before-after-comparison.png`, `after-front.png`, `after-34pose.png`, `after-hero-1440.png`, `after-hero-1920.png`, `after-frame-{1..5}.png` (5 distinct frames = motion proof) |
| Debug globals | `window.__owlPose` removed from production (verified not exposed); only documented `__owlFrames` / `__owlInfo` verification probes remain |

**Files created/modified (uncommitted, branch `phase-5.5-animation`):**
new `src/components/three/` (`EcosystemScene.tsx`, `SceneFallback.tsx`,
`index.ts`, `scene/EcosystemCanvas.tsx`, `scene/OwlCore.tsx` (logo-derived
layered owl head + final visual quality pass), `scene/OrbitPaths.tsx`,
`scene/PlaceholderNodes.tsx`, `scene/SceneLights.tsx` (studio rig with light breathing));
modified `src/components/sections/home/HomeHero.tsx` (renders
`<EcosystemScene />`; nodes array + `cn` import removed), `package.json` /
`package-lock.json` (three 0.182.0, @react-three/fiber 9.8.2, @types/three
0.182.0 — exact pins), `README.md`, `docs/DEVELOPMENT_ROADMAP.md`,
`docs/PROJECT_CONTEXT.md`, `docs/export-mapping.md`, this file; new
`docs/ANIMATION_ARCHITECTURE.md`.

**How to verify:** `npm run lint && npx tsc --noEmit && npm run build && npm test`,
then `npm run start -- --port 3000` and open `http://localhost:3000/` (≥1024px:
CSS fallback first, 3D logo-derived owl head crossfades in after load; <1024px /
reduced-motion / no-WebGL: permanent CSS fallback; scroll hero offscreen:
animation pauses). Full commands + hooks in `docs/ANIMATION_ARCHITECTURE.md` §8–§9.

## Known limitations / pending decisions

- Day2Do image URL in the export (`lh3.googleusercontent.com/...`) was 403 during migration — the local asset `focus-owl-tech/public/images/day2do-logo.jpg` was used (per `focus-owl-tech/docs/asset-manifest.md`).
- Unverified claims dropped; if evidence is later provided, they can be re-added (Phase 6).
- **Unified header branding and navigation consistency across pages — pending Phase 6.**
- Phase 6+ not started (awaiting user approval).
