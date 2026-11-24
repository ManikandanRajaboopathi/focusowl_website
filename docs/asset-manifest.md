# Asset Manifest — Phase 1

Remote Stitch images → local files under `public/images/`.

## Downloaded (unique content)

| Local file | Size | Dimensions | Used for (original alts / pages) |
| --- | --- | --- | --- |
| `focus-owl-tech-logo.jpg` | 28 983 B | 512×512 | Focus Owl Tech logo (Home, Products headers/footers); Focus Owl Core Hub (Products); Focus Owl Tech Brand Emblem (Services) |
| `day2do-logo.jpg` | 30 700 B | 512×341 | Day2Do brand (About, Day2Do page, Home card, Products flagship, Technologies platform) |
| `home-hero-executive.jpg` | 42 473 B | 512×279 | Home hero — executive + cloud dashboards |
| `home-dialog-cinematic.jpg` | 54 494 B | 512×279 | Home overview dialog — cinematic network preview |

All four are valid JPEGs (verified by magic bytes and visual inspection).

## Deduplication

11 unique remote URLs → **4 unique byte-identical groups** → 4 local files:

| MD5 | Remote URL path(s) | Local file |
| --- | --- | --- |
| `6ab06dff…` | `aida-public/AB6AXuAyDASSH…` (logo), `AB6AXuBvcZzAeg…` (core hub), `AB6AXuAXIs073N…` (emblem) | `focus-owl-tech-logo.jpg` |
| `f44354b7…` | `aida-public/AB6AXuBTtU8M9…`, `AB6AXuAQk1oS6…`, `AB6AXuB5xqvAT…`, `AB6AXuC_4WXIL…`, `AB6AXuDAxGe5S…` (five Day2Do URLs) | `day2do-logo.jpg` |
| `efe8b650…` | `aida-public/AB6AXuD20UpRM…` | `home-hero-executive.jpg` |
| `111d1d5a…` | `aida-public/AB6AXuAPrCTW6…` | `home-dialog-cinematic.jpg` |

Note: multiple Stitch URLs return identical bytes; page markup used different `alt` texts for the same image content. Keep one local file; map all URLs to it during page migration.

## Failed / inaccessible

| Remote URL | Pages | Result |
| --- | --- | --- |
| `https://lh3.googleusercontent.com/aida/ALJJyrBc…` (header profile avatar) | All 7 pages | **HTTP 403 Forbidden** on repeated attempts (varied UA, Referer, size params). No local file. **Do not invent a replacement** — leave placeholder or omit until a valid asset is provided. |

## Non-image external assets (not downloaded — Phase 2+ handling)

| Asset | Plan |
| --- | --- |
| Google Fonts: Inter, Plus Jakarta Sans | `next/font/google` (self-host) in Phase 2 |
| Material Symbols Outlined | Single consistent stylesheet in Phase 2 (or SVG later) |
| Tailwind Play CDN | Replaced by compiled Tailwind (already scaffolded) |

## Inline SVGs in exports

Network/diagram SVGs are inline in HTML (About, Home, Products, Services) — migrate with page markup in Phase 4; no separate files.

## Branding for favicon / Open Graph (identify only — not generated)

| Candidate | Why |
| --- | --- |
| **`public/images/focus-owl-tech-logo.jpg`** | Official Focus Owl mark, 512×512, used in Family B header/footer — **primary favicon + OG image candidate** |
| `public/images/day2do-logo.jpg` | Product brand only — use on Day2Do product page OG, not site favicon |

No favicon.ico / opengraph-image generated in Phase 1 (identification only per task 5).

## Original exports

All Google Stitch folders under the workspace root remain **read-only** (unmodified).
