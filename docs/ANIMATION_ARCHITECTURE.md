# Animation Architecture — Three.js on Focus Owl Tech

**Status:** Phase 5.5.1 committed as `6847915` on branch `phase-5.5-animation`.
Phase 5.5.2a (Premium Owl Sculpture) implemented — volumetric procedural owl
replaces the 5.5.1 layered relief — pending visual review on branch
`phase-5.5.2-premium-owl` (uncommitted; baseline `6847915`). Phases 5.5.2b–5.5.4
not started.

**Scope of 5.5.2a:** Home hero stage only (`src/components/sections/home/HomeHero.tsx`,
stage `#ecosystem-stage`). Replace the owl core geometry only; hero layout,
ecosystem node cards, orbit rings, SVG streams, capability gates and fallbacks
unchanged. The full Option C ecosystem expansion (real 3D nodes, choreography,
Day2Do DOM indicator) belongs to Phase 5.5.2b.

**Scope of 5.5.1 (historical):** logo-derived layered owl head core +
foundational scene architecture + 3 placeholder ecosystem nodes.

## 1. Stack

| Choice | Version | Reason |
| --- | --- | --- |
| `three` | `0.182.0` (exact) | ≥r183 deprecates `THREE.Clock`, which R3F instantiates — r182 avoids the console warning |
| `@react-three/fiber` (R3F) | `9.8.2` (exact) | React 19.3 compatible (peers `>=19 <19.4`); declarative scene, frameloop control |
| `@types/three` | `0.182.0` | matches three |
| drei | **not used** | scene needs no loaders/controls/utils; avoids extra weight |
| GSAP / Framer Motion / Lenis | **prohibited by plan** | CSS + R3F `useFrame` only |

Installed with `npm install --save-exact`; `npm audit --omit=dev` → 0 vulnerabilities.

## 2. Component architecture

```
HomeHero (client)
└─ #ecosystem-stage (CSS stage: grid, glow, SVG streams, node cards — unchanged)
   └─ EcosystemScene            src/components/three/EcosystemScene.tsx
      ├─ SceneFallback          extracted original CSS core card + pulse rings + glow
      │                         (fades core+rings when scene active; keeps glow,
      │                          SVG streams, 4 node cards visible)
      └─ CanvasLayer            (unmount resets sceneActive)
          └─ EcosystemCanvas     next/dynamic, ssr:false  scene/EcosystemCanvas.tsx
             └─ <Canvas>         R3F: dpr [1,1.5], frameloop always|never, alpha
                ├─ SceneLights   scene/SceneLights.tsx
                ├─ StudioEnv     scene/StudioEnv.tsx     (procedural PMREM env, onCreated)
                ├─ OrbitPaths    scene/OrbitPaths.tsx   (2 static torus rings)
                ├─ OwlCore       scene/OwlCore.tsx      (volumetric sculpture + eyes)
                ├─ PlaceholderNodes scene/PlaceholderNodes.tsx (3 octahedra)
                └─ FrameProbe    (per-frame counters + context-loss detection)
```

**DOM/3D layering (z-order inside the stage):** CSS glow/streams/node cards stay
in normal flow; the canvas layer is `absolute inset-0 z-[1] pointer-events-none
aria-hidden="true"`; only the DOM core card + 2D pulse rings fade out when the
scene activates. The 4 node cards, dashed SVG streams and brand glow remain DOM
throughout (Phase 5.5.1 keeps them CSS — 3D nodes are placeholders only).

**Accessibility:** canvas is decorative (`aria-hidden`, no pointer events). The
DOM core card remains in the DOM for assistive tech (visually faded when 3D
takes over). Single `h1`, CTA focus order and dialog behavior unchanged.

## 3. Capability gates (progressive enhancement)

`showCanvas = webglOk && desktop && !reducedMotion && !failed && enhanced`

| Gate | Source | Behavior when not satisfied |
| --- | --- | --- |
| `webglOk` | `useSyncExternalStore` + offscreen canvas probe (`getContext('webgl2'\|\|'webgl')`) | CSS fallback, `data-scene-state="fallback"` |
| `desktop` | `matchMedia("(min-width: 1024px)")` | CSS fallback below 1024px (mobile/tablet this phase) |
| `reducedMotion` | `matchMedia("(prefers-reduced-motion: reduce)")` | CSS fallback; scene never mounts |
| `failed` | ErrorBoundary catch, frame-loop `isContextLost()` | permanent session fallback (no retry) |
| `enhanced` | `window load` → `requestIdleCallback({timeout:1500})` (Safari: `setTimeout 800ms`) | scene chunk + WebGL init never compete with initial paint/LCP |
| `inView` / `tabHidden` | IntersectionObserver / `visibilitychange` | `frameloop="never"` (suspend/resume, no unmount) |

`data-scene-state` on the stage wrapper: `"canvas" | "fallback" | "failed"`.
`data-core-card` on the fallback core wrapper (test hook for opacity checks).

**Why context loss is detected in the frame loop:** R3F calls
`gl.forceContextLoss()` when the canvas unmounts, firing `webglcontextlost`.
An intentional teardown therefore produces no further frames, while a real
loss occurs while frames still run — `FrameProbe` checks
`gl.getContext().isContextLost()` each frame, which cannot misfire on teardown.

## 4. Scene content (logo-derived refinement — final visual quality pass)

> **Superseded by Phase 5.5.2a (§11):** the layered relief below is the 5.5.1
> record (committed `6847915`). The hero now renders the volumetric sculpture
> described in §11; this section is retained as architecture history.

The rejected icosahedron prototype was replaced with a layered relief built
directly from `public/images/focus-owl-tech-logo.jpg` (mark crop 153×185 px).
The final visual quality pass smooths contours, domes surfaces, adds a polished
metal / satin ceramic hybrid material system and a lightweight studio rig —
without changing the approved logo proportions, hero position or scale.

**Layer stack** (world S=0.0095, center (76.5, 92.5), camera z5.4 fov40):

| # | Layer | Source shape | Material | z → z+depth |
| --- | --- | --- | --- | --- |
| 1 | Navy back plate | `silhouette` (45 pts, V-notch cut, side bays filled) | polished navy `#24344B`, metal 0.52 rough 0.26 clearcoat 0.72 | 0 → 0.13 |
| 2 | White face | `whiteFace` (34 pts, under-brow polyline, bridge dip) | satin ceramic `#F8FAFD`, metal 0.06 rough 0.34 clearcoat 0.85 | 0.138 → 0.168 |
| 3a | Brow + horns accent | `browHorns` (33 pts) | polished navy (defined metallic contour) | 0.174 → 0.21 |
| 3b | Crescent + lids + beak | `crescentBody` (80 pts) | polished navy | 0.174 → 0.21 |
| 4a | Wing main | `wingMain` (59 pts) | premium azure `#2C5FD6`, metal 0.56 rough 0.27 clearcoat 0.74 | 0.174 → 0.214 |
| 4b | Wing tip | `wingTip` (22 pts) | premium azure (smaller bevel) | 0.174 → 0.214 |
| 5a/b | Iris discs L/R | circle r=11.5px | azure `#1D4ED8` metal 0.45 rough 0.26 | z 0.176 |
| 5c/d | Pupils L/R | `pupilL`/`pupilR` (16 pts each) | polished dark navy `#0F172A`, metal 0.42 rough 0.19 clearcoat 0.9 | 0.176 → 0.20 |
| 5e/f | Iris rings L/R | torus (r=12px, tube=0.006) | azure emissive 0.32±0.12 | z 0.204 |
| 5g/h | Glints L/R | `glintL`/`glintR` (8 pts each) | white optical highlight | 0.206 → 0.214 |

**Geometry pipeline:** PIL crop → classify (navy/blue/white) → 4-connected
component labeling → boundary edge-chaining → Douglas–Peucker simplify →
Chaikin smooth → signed-area CCW normalize. `whiteFace` is constructed
geometrically: silhouette clipped at y=40 with top edge following the clamped
`brow_bottom` polyline (bridge dip preserved). Shape data embedded as typed
arrays in `OwlCore.tsx` (no runtime image loading).

**Visual quality refinements:**
- **Smooth contours:** `ptsToShape` builds a closed quadratic-midpoint spline
  through the logo points — removes raster-derived jagged edges while holding
  the official silhouette, horns, eyes and asymmetric wing.
- **Domed surfaces:** `applyDome()` gently bulges front faces (radial + depth
  falloff) then recomputes vertex normals — gives curved surface transitions
  and real specular response instead of flat front faces.
- **Bevels:** `bevelThickness 0.009 / bevelSize 0.007 / bevelSegments 2`,
  `curveSegments 2` (smaller for pupils/glints/wing-tip). Rounded edges catch
  the studio lights; `curveSegments` kept low to respect the triangle budget.
- **Layer separation:** z-depths re-spaced so no two faces are coplanar —
  removes z-fighting between face, accents, wing and eyes.
- **Materials:** `MeshPhysicalMaterial` with tuned clearcoat/roughness for the
  navy/ceramic/azure/pupil shells; `MeshStandardMaterial` for iris discs
  (shader-variant economy). No textures, no HDRI, no postprocessing.
- **Tone mapping:** ACESFilmic, exposure 1.15, sRGB output (set in `onCreated`).

**Motion (restrained — preserved):**
- Float: `position.y = sin(t·0.55)·0.045`
- Pointer-look: window `pointermove` → damped ±0.18 yaw / ±0.10 pitch (lerp 0.06)
- Iris pulse: `emissiveIntensity = 0.32 + sin(t·0.9)·0.12`
- Light breathing: key `1.3±0.08`, rim `0.62±0.06`, point `1.25±0.12`

- **Orbit paths:** 2 thin `TorusGeometry` rings (static, brand-tinted) — unchanged.
- **Placeholder nodes:** 3 `OctahedronGeometry` meshes orbiting the ring plane
  (azure/silver) — unchanged. Replaced in 5.5.2 by real ecosystem nodes.
- **Lights:** ambient 0.72 + key 1.3 / fill 0.5 / rim 0.62 directional + azure point 1.25 (with breathing).
- **Camera:** perspective, `fov 40`, z 5.4; DPR capped `[1, 1.5]`, antialias on.

## 5. Performance budgets vs measured (headless Chrome 154, SwiftShader)

| Budget | Baseline (5.0) | After final visual refinement | Verdict |
| --- | --- | --- | --- |
| Home JS delta ≤ +220 KB gzip (stretch 180) | 197,035 B gzip (8 initial chunks) | initial 199,700 B + lazy scene chunk 240,203 B = 439,903 B → **+236.8 KB** | **OVER by ~17 KB** — see §7.1 |
| 3D assets ≤ +150 KB | 0 | 0 (fully procedural + inline shape arrays) | PASS |
| Draw calls ≤ 25 | — | 19 | PASS |
| Triangles ≤ 30,000 | — | 11,440 | PASS |
| DPR ≤ 1.5 | — | 1 at dsf=1 (dsf=3 → clamped 1.5) | PASS |
| LCP ≤ 2.5 s and ≤ +200 ms vs baseline | 828 / 340 / 320 ms | 404 / 336 / 324 ms (clean) | PASS (no regression) |
| CLS ≤ 0.02 | 0.0931 (pre-existing) | 0.0931 (unchanged) | pre-existing — see §7.4 |
| TBT (recorded, not a stated budget) | 19 / 99 / 97 ms | Before refinement 543/702/453 → After 530/587/660 ms (clean) | comparable — noise from orphaned Chrome noted, see §7.2 |

Other: `npm run build` PASS, lint PASS, `tsc --noEmit` PASS, `npm test` 35/35,
`npm audit --omit=dev` 0 vulns, all 7 page routes 200, API contract unchanged
(contact invalid→400 / valid→503 / GET→405; early-access invalid→400 / GET→405),
export directories unmodified (0 files newer than phase start).

Phase 5.5.2a budgets (triangles/draw calls/gzip/LCP deltas) — see §11.

## 6. Verification matrix (5.5.1)

Scripts in `/tmp/opencode/` (session tooling, not part of the repo):
`verify_p1.mjs` (desktop flow, 39 checks), `verify_p2.mjs` (capability gates, 18 checks),
`perf_check.mjs`, `measure_js.mjs`.

| Area | Result |
| --- | --- |
| WebGL init, frames advancing (~23 fps under SwiftShader) | PASS |
| DOM core fades (opacity 0), 4 node cards + streams + glow remain | PASS |
| Draw calls 19 / triangles 11,440 / DPR 1 (dsf=3 → 1.5) | PASS |
| Hero CTAs, overview dialog open/close (button + backdrop), focus nav | PASS |
| No horizontal overflow @375/768/1024/1440/1920; single h1 | PASS |
| Stage heights 480/520/520/640/680 px (unchanged from baseline) | PASS |
| Mobile `<1024px` → CSS fallback, core card opacity 1 | PASS |
| Offscreen → `frameloop="never"` (frames freeze); scroll back → resume | PASS |
| Hidden tab → frames freeze (synthetic visibility emulation) | PASS |
| Real context loss (`WEBGL_lose_context`) → canvas removed, fallback restored, frames frozen | PASS |
| Reduced motion fresh load → no canvas, no scene init, fallback visible | PASS |
| Reduced motion mid-session toggle → unmount (frames frozen) → re-enable → remount + resume | PASS |
| WebGL unavailable (`getContext` patched null) → fallback, no errors | PASS |
| DPR cap at deviceScaleFactor=3 → `dpr=1.5`, backing = CSS×1.5 | PASS |
| No hydration warnings; console clean in normal operation | PASS |
| 5-frame hero sequence: all frames byte-differ (motion proof) | PASS |
| Pointer-look responds to synthetic pointermove; `__owlPose` NOT exposed in production | PASS |
| Clean perf run (no interaction): LCP/CLS/TBT recorded (§5) | PASS |

**Screenshots:** baseline `/tmp/opencode/phase551/baseline/home-1440.png`;
final quality pass in `/tmp/opencode/phase551/quality/`:
`before-closeup.png` / `after-closeup.png` + `before-after-comparison.png`,
`after-front.png`, `after-34pose.png`, `after-hero-1440.png`,
`after-hero-1920.png`, `after-frame-{1..5}.png` (motion proof).

## 7. Known issues / deferred

1. **Bundle over budget (+236.8 KB vs +220 KB).** Root cause: R3F calls
   `extend(THREE)` (`@react-three/fiber` dist), passing the whole `three`
   namespace to a function — the bundler must retain all of three (loaders,
   WebGPU/TSL, audio, etc.), defeating tree-shaking. The final geometry/material
   additions add only ~1.1 KB gzip (scene chunk 239,627 → 240,203 B). Remediation
   options for Phase 5.5.4: (a) patch R3F to extend only the element subset we use,
   or (b) drop R3F for a hand-rolled raw-three layer (estimated −60…−90 KB gzip).
2. **TBT elevated in lab** — recorded before refinement 543/702/453 ms and after
   530/587/660 ms (clean runs); comparable, not a stated budget. One long task
   (three.js chunk parse + WebGL init + SwiftShader shader compile) after LCP.
   Measurement note: orphaned Chrome processes from session scripts inflated
   early lab readings (2–3 s); numbers above are from a clean process table.
   Expected lower on real GPUs; re-measure on hardware in 5.5.4.
3. **Pre-existing logo preload warning:** `next/image` priority logo on `/`
   logs "preloaded … but not used" on repeat same-tab navigations. Reproduced
   identically on baseline `8c2e844` (no 3D code) — not introduced by 5.5.1.
4. **CLS 0.0931** — pre-existing at baseline (likely font swap), unchanged by
   this phase; font-loading fix is out of scope (5.5.4 / QA).
5. **Post-context-loss teardown warning:** after a *genuine* context loss,
   R3F's dispose logs `THREE.WebGLRenderer: WEBGL_lose_context extension not
   supported` (three warning while force-losing an already-lost context).
   Failure path still works correctly; normal operation console is clean.
6. **SwiftShader-only environment:** FPS numbers are software-rendered and not
   representative of real GPUs; Lighthouse not installed (as at baseline).
7. **Visual design pending final approval:** logo-derived layered owl head with
   final visual quality pass (smooth splines, domed surfaces, polished metals,
   studio lighting) implemented — reviewer to confirm before 5.5.2 choreography.
8. **Verification-only debug globals:** `window.__owlPose` (screenshot aid) was
   removed from production in this pass — verified not exposed. `window.__owlFrames`
   and `window.__owlInfo` remain as the two documented, minimal verification
   probes used by the browser matrix; they are not used for product behavior.

## 8. Debug/verification hooks (client only)

| Hook | Meaning |
| --- | --- |
| `window.__owlFrames` | frame-loop counter (motion/suspension checks) |
| `window.__owlInfo` | `{calls, triangles, dpr}` from `gl.info` |
| `window.__owlPose(yawDeg, pitchDeg)` | 5.5.2a screenshot pose — **only when `?owlshot=1`** |
| `window.__owlBlink()` | 5.5.2a manual blink trigger — **only when `?owlshot=1`** |
| `?owlnoenv=1` | skip StudioEnv PMREM (A/B capture) |
| `[data-scene-state]` | `"canvas" \| "fallback" \| "failed"` |
| `[data-core-card]` | fallback core wrapper (opacity assertions) |

`window.__owlPose` was a temporary screenshot aid in 5.5.1 and was removed from
production; 5.5.2a re-adds it together with `__owlBlink` **URL-gated** on
`?owlshot=1` (shot mode also freezes gaze and disables autonomous blink for
deterministic captures). Verified inert without the param: on a normal load
`typeof window.__owlPose === "undefined"`.

## 9. How to verify

```bash
npm run lint && npx tsc --noEmit && npm run build && npm test
npm run start -- --port 3000
# browser matrix (session tooling): node /tmp/opencode/verify_p1.mjs http://localhost:3000/ <out>
#                                     node /tmp/opencode/verify_p2.mjs http://localhost:3000/
#                                     node /tmp/opencode/perf_check.mjs http://localhost:3000/ <prefix> 3
```

Manual: open `http://localhost:3000/` at ≥1024px — CSS fallback shows first,
3D core crossfades in after load; resize <1024px → fallback returns; toggle OS
reduced-motion → fallback; scroll hero offscreen → animation pauses.

## 10. Phase boundaries

- **5.5.1 done (committed `6847915` on `phase-5.5-animation`):** foundation,
  logo-derived layered owl head core, placeholder nodes, gates/fallbacks,
  budgets + verification.
- **5.5.2a done (this doc §11, pending visual review):** volumetric premium owl
  sculpture, eyes/gaze/blink, StudioEnv PMREM, shot-mode harness. **Not done:**
  final ecosystem nodes, choreography, scroll animations, Day2Do DOM indicator
  (5.5.2b+).
- Do not redesign the approved hero; 5.5.2b builds on this architecture.

## 11. Phase 5.5.2a — Premium Owl Sculpture (current)

**Goal:** replace the 5.5.1 flat layered-plate relief with a true volumetric,
smooth, premium procedural sculpture — unified body/head depth, smooth contours,
metallic navy/azure + white ceramic face, layered expressive eyes with gaze and
a subtle synchronized corporate blink — while preserving the hero layout,
ecosystem node cards, orbit rings, capability gates, fallbacks and all budgets.
Approach A+ (fully procedural) approved; no Blender/GLB assets; no new
dependencies; Stitch exports untouched. Branch `phase-5.5.2-premium-owl`,
baseline `6847915`, uncommitted.

**Files:** new `src/components/three/scene/StudioEnv.tsx`; rewritten
`src/components/three/scene/OwlCore.tsx`; `src/components/three/scene/EcosystemCanvas.tsx`
(env wiring in `onCreated` + dispose ref). `SceneLights`, `OrbitPaths`,
`PlaceholderNodes`, `EcosystemScene`, `SceneFallback`, `HomeHero` unchanged.

### 11.1 Geometry — closed shell on a uniform mark-px grid

- Logo mark space (153×185 px crop) sampled on a uniform grid,
  `GRID_H_PX = 2.15` px. A vertex is active if inside the contour polygon or
  outside within `0.35·H` (outside vertices are projected onto the contour);
  a cell is kept only when all 4 corners are active — the grid is clipped to
  the silhouette so the interior contains no staircase edges.
- **Front surface** = zone-based height field: base dome + region lifts
  (white face, brow, crescent, wing/wingtip, belly, beak, ear-tuft accents)
  and recesses (eye sockets), with rim taper and edge falloff.
  **Back surface** = mirrored shallow dome. **Side wall** = quads swept along
  the directed-edge boundary loop → one watertight mesh with real depth —
  no plates, no inter-layer gaps, no z-fighting.
- **Contour snap post-pass:** after the boundary loop is built, every boundary
  vertex is projected onto the logo contour polyline (front position, mirrored
  back twin, UVs and edge flags updated together). This removed the residual
  ~1·H (≈3 px at closeup) staircase caused by boundary edges joining
  on-contour vertices to interior grid vertices; the silhouette now shows only
  normal 1–2 px antialias stepping (verified on native-resolution crops).
- Vertex normals recomputed from the shell; `GRID_H_PX` tuned for budget
  (2.1 → 2.15: 22,332 → 21,612 triangles, inside the 22,000 target).

### 11.2 Surface treatment (Canvas2D textures, 0 KB image assets)

- `paintAlbedo()` / `paintOrm()` / `paintEyeTexture()` rasterize the logo
  regions (polished navy body, satin white ceramic face, premium azure wing,
  brow/crescent/beak, sockets) into 1024×~1238 textures in mark space — smooth,
  anti-aliased color boundaries without raster-derived geometry jaggedness.
- Materials: `MeshPhysicalMaterial` (clearcoat metal navy/azure, satin ceramic
  white), roughness/metalness driven by the ORM map; ACESFilmic tone mapping
  and the 5.5.1 studio light rig preserved.

### 11.3 Eyes — gaze + corporate blink

- Per eye: textured globe (iris, pupil, glints) + upper/lower lid shells in
  face ceramic white (lid radii 1.06× / 1.035× the globe to avoid z-fighting).
- Gaze: damped follow of the pointer-look target, both eyes synchronized.
- Blink: upper lid −0.7 → +0.7 rad, lower +0.17 → −0.87 rad, easeInOutCubic,
  0.42 s (close 40% / hold 12% / open 48%), autonomous interval 4–7.5 s.

### 11.4 StudioEnv — procedural PMREM environment

`setupStudioEnv(gl, scene)` builds a procedural equirect gradient with softbox
bands and converts it once via `PMREMGenerator.fromEquirectangular` in Canvas
`onCreated`; the dispose function is stored in a ref (plain function called
from `onCreated`, not a hook — satisfies `react-hooks/immutability`). Gives the
metallic navy/azure authentic specular response. `?owlnoenv=1` skips it for
A/B captures. No HDR files, no loaders.

### 11.5 Budgets vs measured

| Budget | Measured | Verdict |
| --- | --- | --- |
| Draw calls ≤ 24 target / 25 max | 12 | PASS |
| Triangles ≤ 22,000 target / 30,000 max | 21,612 | PASS |
| DPR ≤ 1.5 | 1 at deviceScaleFactor 1 | PASS |
| Scene chunk gzip ≤ +5 KB vs 5.5.1 (240,203 B) | 242,929 B → **+2,726 B** | PASS |
| LCP regression ≤ +200 ms | warm A/B 476 ms (env on) vs 428 ms (env off) → +48 ms | PASS |
| Reduced motion → canvas fully disabled | `state=fallback`, `canvas=false` | PASS |
| Mobile <1024px fallback | `state=fallback`, core opacity 1, overflow 0 px | PASS |
| New dependencies | none | PASS |
| Backend API contracts unchanged | contact/early-access GET→405, invalid POST→400 (as baseline) | PASS |

### 11.6 Verification matrix (5.5.2a)

| Area | Result |
| --- | --- |
| `npm run lint` / `npx tsc --noEmit` / `npm run build` / `npm test` | PASS / PASS / PASS / 35 of 35 |
| 7 page routes (CDP, title + H1 + console) | 7×200, 0 console/page errors |
| Scene stats (`window.__owlInfo`) | calls 12, triangles 21,612, dpr 1 |
| Silhouette smoothness (native-res crops of front/closeup) | PASS — only 1–2 px AA steps |
| Views captured: front, 3/4, side, closeup (dsf 2), hero 1440/1920 | PASS |
| Blink (`__owlBlink()` + 6-frame sequence) | PASS — lids close/reopen, no artifacts |
| PMREM A/B (`env-on.png` vs `env-off.png`) | PASS — specular response present only with env |
| Reduced-motion emulation | PASS — no canvas, fallback state |
| Mobile 390×844 | PASS — fallback, core opacity 1, 0 px overflow |
| Harness gating (normal load) | PASS — `__owlPose`/`__owlBlink` absent without `?owlshot=1` |
| Export read-only integrity | PASS — 0 files under `focus_owl_tech_*` / `executive_azure_slate` touched |

**Evidence:** `phase-5.5.2a-evidence/` (workspace root): `before/` (5.5.1
captures), `after/` (`front`, `34pose`, `side`, `closeup`, `hero-1440`,
`hero-1920`, `blink-1`…`blink-6`, `mobile-fallback`), `perf/` (`env-on`,
`env-off`, LCP/FPS/heap records).
