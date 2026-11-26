# Export Mapping — Focus Owl Tech (Migration Ledger)

Read-only Google Stitch exports → React implementation mapping (Phase 4+).
All paths workspace-relative; Stitch exports are read-only sources of truth.

## Routes

| Route | Export source | App route | Components |
| --- | --- | --- | --- |
| `/` | — (Home) | `focus-owl-tech/src/app/page.tsx` | `focus-owl-tech/src/components/sections/home/` |
| `/about` | `focus_owl_tech_about_us/code.html` | `focus-owl-tech/src/app/about/page.tsx` | `focus-owl-tech/src/components/sections/about/` |
| `/services` | `focus_owl_tech_services/code.html` | `focus-owl-tech/src/app/services/page.tsx` | `focus-owl-tech/src/components/sections/services/` |
| `/technologies` | `focus_owl_tech_technologies/code.html` | `focus-owl-tech/src/app/technologies/page.tsx` | `focus-owl-tech/src/components/sections/technologies/` |
| `/products` | `focus_owl_tech_products_ecosystem/code.html` (families A/B) | `focus-owl-tech/src/app/products/page.tsx` | `focus-owl-tech/src/components/sections/products/` |
| `/products/day2do` | `focus_owl_tech_day2do_product/code.html` | `focus-owl-tech/src/app/products/day2do/page.tsx` | `focus-owl-tech/src/components/sections/day2do/` |
| `/contact` | `focus_owl_tech_contact_us/code.html` | `focus-owl-tech/src/app/contact/page.tsx` | `focus-owl-tech/src/components/sections/contact/` |

Full route table: `focus-owl-tech/src/lib/site.ts` (`routes`).

## Technologies export → components (`focus_owl_tech_technologies/code.html`, 657 lines)

| Export § | Heading | React component | Notes |
| --- | --- | --- | --- |
| §1 | Hero + "Topology Map v4.2" diagram | `TechnologiesHero.tsx` + `TechnologiesTopologyMap.tsx` | `animate-ping` → `animate-pulse-ring` (globals.css); "Verified Enterprise Stack" → "Enterprise Architecture Overview" (user req); "0.00ms failover" + "Sub-50ms" claims dropped |
| §2 | STACK ARCHITECTURE (6 cards) | `TechnologiesStack.tsx` | `id="tech-stack"` preserved |
| §3 | ENGINEERING STANDARDS (4 principles) | `TechnologiesPrinciples.tsx` | "03 / VELOCITY" footer changed to neutral "Optimized render pipelines" |
| §4 | REAL-WORLD IMPLEMENTATION (3 pillars) | `TechnologiesInAction.tsx` | Day2Do card → `focus-owl-tech/public/images/day2do-logo.jpg`; "Sub-50ms" dropped |
| §5 | Closing CTA + trust indicators | `TechnologiesClosingCta.tsx` | CTAs map: `data-path="discuss-project"` → `/contact`, `data-path="services"` → `/services` |
| Footer | Dark footer (badges + columns) | `Footer.tsx` (`a-tech` config in `site.ts`) | SOC2/ISO/GDPR badges + unroutable footer items omitted per approved plan |

## Products export → components (`focus_owl_tech_products_ecosystem/code.html`, 944 lines)

*(completed Phase 4.5 — see `DEVELOPMENT_STATUS.md`)*

| Export § | Heading | React component | Notes |
| --- | --- | --- | --- |
| §1 | Hero + ecosystem topology (Innovative Products.) | `ProductsHero.tsx` | SVG with `.stream-line` paths, center node, satellite nodes; CTAs → `routes.day2do` / `#upcoming-pipeline`; Family B `max-w-[1280px] xl:max-w-[1440px]` |
| §2 | Featured Product Showcase — Day2Do (`#featured-day2do`) | `ProductsFlagshipDay2Do.tsx` | Dark navy; local `day2do-logo.jpg`; workspace mockup labeled "Illustrative Product Preview" (post-visual-review; invented dates/metrics not carried over) |
| §2b | 6 dashboard feature modules | `ProductsDashboardModules.tsx` | `toggleModule` → React `onClick` active-state toggle |
| §3 | Upcoming Products (`#upcoming-pipeline`) | `ProductsUpcoming.tsx` | BMS + Future Innovations flagged as Concept / Planned and Coming in the Future |
| §4 | Product Philosophy (`#product-philosophy`) | `ProductsPhilosophy.tsx` | 4 pillars (PRINCIPLE // 01–04) |
| §5 | Closing CTA (dark navy) | `ProductsClosingCta.tsx` | "Let's Connect" → `/contact`; export `href="#newsletter"` → `/contact` (no newsletter route; labeled "Request Product Updates") |
| Footer | Family B footer | `Footer.tsx` (`b` config in `site.ts`) | Certifications (SOC2/ISO/GDPR) omitted per approved plan |

## Day2Do product export → components (`focus_owl_tech_day2do_product/code.html`, 527 lines)

| Export § | Heading | React component | Notes |
| --- | --- | --- | --- |
| §1 Hero (H1 + trust badges) | `Day2DoHero.tsx` | Family A (`a-classic`); CTAs → `#early-adopter`, `#architecture`; hero metrics replaced with neutral values ("High-Volume Publishing Flow", "Ongoing/Timely/Integrated"); "Zero Bloat Engineering" trust badge → "Streamlined Product Flow" |
| §2 Dashboard preview | `Day2DoDashboardPreview.tsx` | Client (micro-nav + filter pill state); illustrative sample data; "Pending" label on Approvals (dropped "2") |
| §3 Key modules | `Day2DoKeyModules.tsx` | 3 cards (Integrated Campaign & Content Hub — fixed `&amp;` string-literal bug; Frictionless Collaborative Approvals; Predictive Multi-Channel Dispatch) |
| §4 Architecture strip (`id="architecture"`) | `Day2DoArchitectureStrip.tsx` | 3 items; "SOC2 Ready" dropped from "Enterprise-Grade Zero Trust Architecture" |
| §5 Early adopter (`id="early-adopter"`) | `Day2DoEarlyAdopter.tsx` | Form: local state (email + success); success message neutralized; footer text neutralized |

Day2Do visual-review refinements (Phase 4.6, see `DEVELOPMENT_STATUS.md`):

- §2 dashboard: constrained to the Family A 1280px `Container` (outer section full-bleed); illustrative label "Illustrative Product Preview" visible at all widths; sample captions ("Showing the {Week/Day/Quarter} sample — illustrative data, not live activity") update with the active filter; dashboard task title "Q3 Keynote Livestream Launch" → "Keynote Livestream Launch" (no date claims).
- Claims neutralized: "Early Adopter Program Open" → "In Development · Early Access Interest"; "Autonomic Sync Active" → "Connected Workspace"; "Enterprise-Grade Zero Trust Architecture" → "Security-Focused Architecture"; "Encrypted at rest, role-based access control, and complete immutable activity histories" → "Role-based access control and audit trails — security design goals"; "Automated Compliance" → "Compliance Checks"; "Predictive Multi-Channel Dispatch" → "Multi-Channel Dispatch"; "immutable audit trails" → "versioned audit records".
- §5 early adopter form: simulated success removed (honest "Early access registration is not yet available" notice on valid submit; input cleared; no persistence substitute); product inquiry link → `routes.contact` (deferred to Phase 4.7); accessible email labeling/validation preserved for Phase 5 API integration.

## Contact export → components (`focus_owl_tech_contact_us/code.html`)

| Export § | Heading | React component | Notes |
| --- | --- | --- | --- |
| §1 Hero (LIGHT THEME) | `ContactHero.tsx` | Family A (`a-contact`); "LET'S CONNECT" pill, H1 gradient, reassurance badges |
| §2 Main Contact & Enquiry (2-col grid) | `ContactForm.tsx` (client) + `ContactChannels.tsx` | Form card (7 cols) + channels card (5 cols); ids `enquiry-form`, `contact-form-section`; fields Full Name / Business Email / Phone (Optional) / Company Name (Optional) / Service Interested In / Project Budget (Optional) / Project Description; service + budget option lists preserved |
| §2 Right column | `ContactChannels.tsx` | "Other Ways to Connect" — Email Us, Business Enquiries, General Support (mailto → `siteConfig.emails` in `site.ts`); Office & Remote Operations box → neutral "Business Collaboration" (user visual-review refinements: regional hub/SLA claims removed) |
| §3 What Happens Next (3-step) | `ContactProcess.tsx` | "TRANSPARENT ENGAGEMENT" eyebrow, "What Happens Next?", 3 sequential steps (01 Share Your Requirements / 02 Discuss the Right Solution / 03 Plan the Next Steps) with footer lines |
| §4 Closing (DEEP OBSIDIAN DARK NAVY) | `ContactClosingCta.tsx` | "Your Next Big Idea Starts with a Conversation." + CTA "Start a Conversation" (scrolls to form); unverified export badges (SOC2 Calibrated Confidentiality) dropped per approved plan |

Phase 4.7 user visual-review refinements (see `DEVELOPMENT_STATUS.md`): claims neutralized ("Confidentiality Assured" → "Secure Communication Channels", "Direct Senior Engineer Access" → "Structured Engineering Engagement", "Full milestone predictability" → "Transparent engineering roadmap"; "24 business hours"/SLA claims removed), LinkedIn card removed, privacy notice neutralized ("handled with care", no security claims), visible pre-submission notice "Online inquiry submission is not yet available." before the send button.

## General mapping rules (keep for future phases)

1. Every export `<section>` → one React section component under `focus-owl-tech/src/components/sections/<family>/`.
2. Export page composition (e.g., Services/About) → page component in `focus-owl-tech/src/app/<route>/page.tsx`.
3. Export `href="#"`/`data-path="…"` → real routes from `focus-owl-tech/src/lib/site.ts`.
4. Export IDs preserved where they matter (e.g., `id="tech-stack"` used by the hero CTA).
5. Unverified claims → dropped unless evidence is added in a later phase (design-tokens.md "Unverified claims").
