# Design Tokens — Focus Owl Tech (Phase 1)

Source of truth priority (approved plan):

1. **Rendered HTML/CSS exports** (actual design)
2. **`executive_azure_slate/DESIGN.md`** (supporting documentation)

Original exports and `DESIGN.md` remain untouched. This file records tokens and documented conflicts for the Next.js + Tailwind migration.

---

## Design families (preserve both)

| Family | Pages | Header | Notes |
| --- | --- | --- | --- |
| **A** | About, Services, Technologies, Contact, Day2Do | `h-16`, Material `visibility` icon logo, token utility classes | Full Tailwind token config (`headline-*`, `surface-*`, `space-*`, `px-margin`) |
| **B** | Home, Products | `h-20`, image logo + `FOCUS • INNOVATE • SOLVE` tagline, slate/blue utility classes | Minimal config (`brand-azure`, `font-headline`/`font-body`); uses raw `slate-*` / `blue-*` |

---

## Shared color tokens (Family A HTML config = DESIGN.md frontmatter)

| Token | Value |
| --- | --- |
| `primary` | `#0048c8` |
| `on-primary` | `#ffffff` |
| `primary-container` | `#1e60f2` |
| `on-primary-container` | `#eceeff` |
| `brand-azure-hover` | `#2563EB` |
| `secondary` | `#565e74` |
| `surface` / `background` | `#faf8ff` |
| `surface-pure` | `#FFFFFF` |
| `surface-canvas` | `#F8FAFC` |
| `surface-dark-base` | `#0B1120` (Family A) / `#090E1C` (Family B config — see C3) |
| `surface-dark-elevated` | `#0F172A` |
| `border-light` | `#E2E8F0` |
| `border-dark` | `rgba(255, 255, 255, 0.08)` |
| `text-primary-dark` | `#090E1C` |
| `text-secondary-dark` | `#475569` |
| `on-surface` | `#161b2a` |
| `on-surface-variant` | `#434655` |
| `outline` | `#737687` |
| `outline-variant` | `#c3c5d8` |
| `error` | `#ba1a1a` |

### Family B additional / raw utilities

| Token / utility | Value |
| --- | --- |
| `brand-azure` | `#1e60f2` |
| Common raw blues | `blue-600` `#2563eb`, `blue-700` `#1d4ed8` (usage in markup) |
| Common raw slates | `slate-50`…`slate-900` (Family B markup) |

---

## Typography

**Headlines:** Plus Jakarta Sans  
**Body / controls:** Inter  

| Token | Size | Line height | Weight | Letter spacing |
| --- | --- | --- | --- | --- |
| `headline-hero` | 56px (36px mobile → `headline-hero-mobile` 36/44) | 64px | 700 | -0.03em |
| `headline-hero-mobile` | 36px | 44px | 700 | -0.025em |
| `headline-xl` | 40px (mobile `headline-xl-mobile` 28/36) | 48px | 700 | -0.025em |
| `headline-xl-mobile` | 28px | 36px | 700 | -0.02em |
| `headline-lg` | 32px | 40px | 600 | -0.02em |
| `headline-md` | 24px | 32px | 600 | -0.015em |
| `headline-sm` | 20px | 28px | 600 | -0.01em |
| `body-lg` | 18px | 28px | 400 | -0.01em |
| `body-md` | 16px | 24px | 400 | 0 |
| `body-sm` | 14px | 20px | 400 | 0 |
| `label-md` | 14px | 20px | 500 | 0.01em |
| `label-sm` | 12px | 16px | 600 | 0.02em |
| `label-eyebrow` | 11px | 16px | 700 | 0.08em (uppercase) |

Font loading in exports:

- Google Fonts: `Inter` 400–700; `Plus Jakarta Sans` 600–700  
- Contact, Home, Products also request Plus Jakarta Sans **800** (see C7)  
- Material Symbols Outlined (two stylesheet variants across pages)

---

## Spacing & layout

| Token | Value |
| --- | --- |
| `gutter` | 1.5rem |
| `margin` | 2rem |
| `space-xs` | 0.25rem |
| `space-sm` | 0.5rem |
| `space-md` | 1rem |
| `space-lg` | 1.5rem |
| `space-xl` | 2.5rem |

Containers in exports: `max-w-7xl` (many Family A pages) vs `max-w-[1280px]` (Home, Products, Contact).

Breakpoint usage: `sm`, `md`, `lg` (dominant), `xl` (Home/Products nav).

---

## Border radius — see conflict C1

**HTML (source of truth):** `DEFAULT: 0.25rem`, `lg: 0.5rem`, `xl: 0.75rem`, `full: 9999px`  
**DESIGN.md prose:** `sm: 0.25`, `DEFAULT: 0.5`, `md: 0.75`, `lg: 1`, `xl: 1.5`

---

## Conflicts C1–C7 (approved plan)

| ID | Topic | DESIGN.md | Exported HTML | Resolution |
| --- | --- | --- | --- | --- |
| **C1** | Border radius scale | `DEFAULT 0.5`, `lg 1`, `xl 1.5` | `DEFAULT 0.25`, `lg 0.5`, `xl 0.75` | **HTML wins** — implement HTML values |
| **C2** | “Primary” in prose | Core allocation calls `#1E60F2` “Primary” | Token `primary = #0048c8`; `#1E60F2` = `primary-container` / Family B `brand-azure` | **HTML wins** — keep both tokens; treat prose as informal |
| **C3** | `surface-dark-base` | `#0B1120` | Family A: `#0B1120`; Family B config: `#090E1C` | **Per-family values** — do not unify silently |
| **C4** | Two visual systems | One unified system described | Home + Products = parallel slate/blue system | **Preserve both families** (variant components) |
| **C5** | Header height / logo | Not specified | A: `h-16` icon; B: `h-20` image + tagline | **Preserve both** |
| **C6** | Primary CTA style | Gradient `135deg #2563EB→#1E60F2` | A: solid `bg-primary-container` + inset highlight; B: solid `bg-blue-600` | **HTML wins** per family |
| **C7** | Font weight 800 | Not in type scale | Loaded/used only on Contact, Home, Products | **Keep 800 load** where those pages use it |

---

## Elevation (DESIGN.md, aligned with HTML shadows)

**Light:** card `#FFFFFF` + `1px #E2E8F0`; hover border `#CBD5E1` + `0 12px 24px -4px rgba(15,23,42,0.08)`  
**Dark:** panel `#0F172A` + `1px rgba(255,255,255,0.08)`; active azure outline `rgba(30,96,242,0.35)`

---

## Component notes (from exports)

- **Primary CTA (A):** `bg-primary-container` (`#1e60f2`), `inset 0 1px 0 rgba(255,255,255,0.2)`, hover shadow `0 8px 20px -4px rgba(30,96,242,0.4)`  
- **Primary CTA (B):** `bg-blue-600 hover:bg-blue-700`, lift `-translate-y-0.5`, blue glow shadows  
- **Forms (A):** height `h-11`, `rounded-lg`, focus ring `focus:ring-2 focus:ring-primary`  
- **Eyebrow:** `label-eyebrow`, uppercase, `0.08em` tracking  

---

## Unverified claims (Phase 6a — do not ship)

SOC2 / ISO 27001 / GDPR badges, uptime/SLA percentages, latency ms, savings %, and similar certification/performance/business claims are **not** to be migrated without evidence. Full inventory remains in the approved migration plan §6.
