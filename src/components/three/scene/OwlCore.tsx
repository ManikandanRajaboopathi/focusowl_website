"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Premium volumetric owl sculpture (Phase 5.5.2a).
 *
 * Replaces the Phase 5.5.1 layered relief with a single closed shell:
 * a uniform interior grid clipped to the logo silhouette (near-boundary
 * vertices projected onto the smooth spline contour), lofted between a
 * sculpted front height-field and a shallow-domed back, stitched by a
 * shared boundary wall. Soft zone lifts (face disk, brow, wing, belly,
 * beak, eye sockets, ear tufts) give the volume its anatomy without any
 * plate seams. Colour / metalness / roughness come from runtime Canvas2D
 * maps painted in logo pixel space; eyes are embedded globes with painted
 * irises, pointer gaze and corporate-style synchronized blinks.
 *
 * Decorative only — must not replace or redefine the official logo asset.
 *
 * Screenshot harness (URL-gated by `?owlshot=1`, inert otherwise):
 *   window.__owlPose(yawDeg, pitchDeg) — lock pose instantly
 *   window.__owlBlink()                — trigger one blink
 */

// ─── Logo shape polygons (px space, 153×185 mark crop) ───────────────────────
// Generated from public/images/focus-owl-tech-logo.jpg — do not hand-edit.
type Pt = readonly [number, number];

const SILHOUETTE: readonly Pt[] = [
  [13.0, 5.0], [24.5, 16.25], [37.25, 21.75], [64.5, 28.25], [70.25, 31.25],
  [78.5, 40.5], [91.5, 29.75], [124.5, 18.75], [142.0, 6.5], [140.75, 14.5],
  [135.75, 23.25], [129.25, 29.75], [115.5, 37.75], [130.25, 41.5], [133.75, 48.5],
  [135.0, 63.5], [133.25, 68.5], [142.25, 71.5], [147.0, 88.5], [146.0, 114.5],
  [141.75, 128.5], [135.75, 138.25], [122.5, 149.25], [109.75, 154.75], [124.75, 156.25],
  [117.5, 164.25], [106.5, 172.25], [86.25, 179.75], [71.5, 179.75], [60.0, 177.25],
  [34.75, 163.75], [24.25, 153.25], [16.75, 142.5], [10.25, 130.25], [5.0, 110.5],
  [5.0, 87.5], [7.0, 77.5], [15.75, 56.5], [23.25, 45.75], [28.75, 40.25],
  [41.25, 37.75], [25.75, 29.75], [18.25, 22.25], [14.0, 14.5], [13.0, 5.5],
];

const WHITE_FACE: readonly Pt[] = [
  [30.38, 40.0], [48.62, 40.0], [61.12, 45.19], [72.88, 55.94], [79.38, 68.62],
  [85.38, 56.62], [94.62, 47.38], [104.12, 42.06], [109.38, 40.0], [123.84, 40.0],
  [131.56, 44.12], [134.22, 54.12], [134.14, 67.75], [140.86, 72.0], [145.22, 82.12],
  [146.62, 98.25], [145.27, 115.5], [142.17, 126.48], [136.05, 137.11], [124.19, 147.53],
  [113.08, 153.81], [122.45, 157.66], [110.62, 169.25], [84.75, 179.28], [64.31, 178.19],
  [34.36, 162.62], [17.75, 143.75], [11.14, 131.31], [6.97, 117.91], [5.0, 101.88],
  [5.75, 83.75], [16.61, 55.8], [23.81, 45.39], [30.11, 40.02],
];

const BROW_HORNS: readonly Pt[] = [
  [48.69, 24.62], [68.38, 29.69], [74.94, 34.94], [80.12, 42.0], [85.59, 34.78],
  [92.28, 29.88], [101.19, 26.17], [112.28, 23.83], [124.0, 19.69], [131.36, 15.7],
  [140.61, 7.81], [141.91, 7.5], [142.52, 8.44], [142.0, 13.08], [139.81, 18.94],
  [132.81, 27.47], [123.31, 34.5], [101.33, 45.42], [92.17, 51.08], [86.09, 57.56],
  [80.22, 66.91], [78.11, 65.55], [71.14, 54.25], [63.31, 47.25], [55.81, 43.31],
  [35.5, 36.25], [24.08, 28.94], [15.83, 19.19], [13.62, 13.66], [13.14, 7.78],
  [15.11, 7.72], [21.91, 14.09], [29.88, 18.94],
];

const CRESCENT_BODY: readonly Pt[] = [
  [124.44, 44.25], [125.53, 42.06], [128.2, 40.56], [130.31, 40.88], [131.91, 42.62],
  [135.38, 51.66], [135.77, 62.47], [133.81, 69.81], [130.56, 75.22], [125.31, 80.38],
  [118.53, 84.62], [112.95, 86.5], [105.09, 87.3], [89.34, 84.91], [85.27, 87.02],
  [80.73, 91.62], [78.59, 92.0], [72.22, 86.05], [69.56, 84.91], [51.94, 88.0],
  [37.72, 83.62], [35.59, 83.94], [31.94, 97.77], [31.0, 110.0], [32.12, 123.19],
  [36.38, 137.0], [42.06, 148.81], [49.83, 159.09], [56.12, 165.56], [71.14, 176.69],
  [73.16, 179.31], [67.31, 179.31], [57.66, 176.72], [40.62, 168.16], [30.0, 159.56],
  [19.06, 147.38], [10.38, 128.94], [6.78, 115.5], [5.41, 96.88], [6.66, 81.25],
  [10.94, 67.12], [18.62, 52.62], [25.19, 44.81], [30.53, 41.97], [34.38, 42.62],
  [52.92, 50.83], [55.73, 52.89], [56.67, 57.25], [59.53, 57.59], [61.12, 56.0],
  [64.3, 57.72], [64.89, 60.8], [62.7, 64.23], [59.27, 67.36], [55.48, 68.89],
  [48.16, 67.36], [43.44, 62.31], [44.17, 53.56], [43.09, 50.56], [40.19, 48.69],
  [35.44, 48.12], [32.69, 50.06], [31.0, 57.5], [32.31, 65.16], [35.41, 71.19],
  [43.98, 78.17], [54.19, 80.62], [62.5, 79.31], [72.67, 72.5], [75.09, 80.08],
  [80.06, 83.92], [84.36, 79.55], [86.88, 72.0], [93.78, 78.09], [103.83, 80.95],
  [112.81, 79.69], [121.19, 74.81], [125.75, 68.5], [127.81, 61.8], [127.53, 52.11],
];

const WING_MAIN: readonly Pt[] = [
  [124.56, 148.88], [118.84, 152.44], [104.12, 157.59], [101.12, 157.44], [99.81, 159.59],
  [98.31, 159.34], [97.81, 160.59], [96.03, 160.41], [94.03, 161.97], [92.56, 161.72],
  [92.47, 159.47], [89.53, 158.69], [89.56, 157.22], [87.59, 155.78], [88.44, 152.22],
  [91.03, 150.47], [92.97, 147.62], [95.62, 146.72], [99.09, 143.34], [110.58, 137.81],
  [120.34, 131.28], [126.28, 125.44], [129.36, 120.25], [112.3, 132.77], [97.5, 138.75],
  [91.97, 142.59], [90.22, 142.44], [88.88, 144.53], [86.28, 145.28], [83.94, 147.34],
  [80.72, 146.12], [80.47, 144.03], [78.03, 141.52], [78.5, 137.84], [77.03, 139.41],
  [74.47, 137.77], [74.09, 134.17], [76.56, 131.88], [77.19, 126.88], [78.66, 126.59],
  [79.0, 123.72], [82.59, 120.81], [82.41, 119.19], [83.81, 118.69], [88.06, 112.97],
  [106.31, 100.22], [110.31, 98.97], [113.47, 96.56], [121.22, 93.06], [131.03, 86.59],
  [135.22, 82.59], [142.09, 72.27], [145.81, 81.12], [147.38, 91.53], [147.25, 107.38],
  [145.38, 120.5], [142.16, 129.75], [136.34, 139.28], [132.12, 143.73],
];

const WING_TIP: readonly Pt[] = [
  [122.0, 160.38], [115.25, 167.44], [113.25, 168.19], [111.25, 170.44], [109.12, 171.19],
  [105.62, 174.0], [103.75, 173.0], [100.12, 174.88], [99.31, 173.38], [101.0, 172.38],
  [98.19, 171.62], [97.25, 169.88], [97.56, 168.12], [96.0, 167.62], [98.12, 164.44],
  [99.88, 164.56], [100.12, 163.38], [102.19, 162.19], [108.31, 160.19], [112.69, 159.81],
  [116.31, 158.19], [126.0, 156.38],
];

// ─── Coordinate transform ─────────────────────────────────────────────────────
// Mark crop is 153×185 px; center at (76.5, 92.5); scale S units/px.
const MARK_W = 153;
const MARK_H = 185;
const S = 0.0095;
const CX = 76.5;
const CY = 92.5;

function toWorld(px: number, py: number): [number, number] {
  return [(px - CX) * S, (CY - py) * S];
}

// ─── Math helpers ─────────────────────────────────────────────────────────────
function smooth01(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t * t * (3 - 2 * t);
}

/** Quadratic-midpoint spline (same construction as the 5.5.1 extrude shape). */
function sampleSpline(pts: readonly Pt[], subdiv: number): Pt[] {
  const n = pts.length;
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(pts[n - 1], pts[0]);
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const p0 = i === 0 ? start : mid(pts[i - 1], pts[i]);
    const p1 = pts[i];
    const p2 = mid(pts[i], pts[(i + 1) % n]);
    for (let s = 0; s < subdiv; s++) {
      const t = s / subdiv;
      const u = 1 - t;
      out.push([
        u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
        u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
      ]);
    }
  }
  return out;
}

/** Signed distance to a closed polyline: positive inside, negative outside. */
function insideAndDist(poly: readonly Pt[], x: number, y: number): number {
  let inside = false;
  let best = Infinity;
  const n = poly.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
    const dx = xj - xi;
    const dy = yj - yi;
    const len2 = dx * dx + dy * dy || 1e-12;
    let t = ((x - xi) * dx + (y - yi) * dy) / len2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = x - (xi + t * dx);
    const ey = y - (yi + t * dy);
    const d2 = ex * ex + ey * ey;
    if (d2 < best) best = d2;
  }
  const d = Math.sqrt(best);
  return inside ? d : -d;
}

/** Nearest point on a closed polyline (for boundary projection). */
function nearestOnPoly(poly: readonly Pt[], x: number, y: number): Pt {
  let best = Infinity;
  let bx = x;
  let by = y;
  const n = poly.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const dx = xj - xi;
    const dy = yj - yi;
    const len2 = dx * dx + dy * dy || 1e-12;
    let t = ((x - xi) * dx + (y - yi) * dy) / len2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = xi + t * dx;
    const py = yi + t * dy;
    const d2 = (x - px) * (x - px) + (y - py) * (y - py);
    if (d2 < best) {
      best = d2;
      bx = px;
      by = py;
    }
  }
  return [bx, by];
}

function ellipsePts(cx: number, cy: number, rx: number, ry: number, n = 36): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return pts;
}

// ─── Smoothed polylines (shared by geometry + texture painting) ──────────────
const CONTOUR = sampleSpline(SILHOUETTE, 8);
const FACE_PTS = sampleSpline(WHITE_FACE, 6);
const BROW_PTS = sampleSpline(BROW_HORNS, 6);
const CRESCENT_PTS = sampleSpline(CRESCENT_BODY, 6);
const WING_PTS = sampleSpline(WING_MAIN, 6);
const WINGTIP_PTS = sampleSpline(WING_TIP, 6);

// ─── Soft zone lifts (mark px) ────────────────────────────────────────────────
interface Zone {
  poly: readonly Pt[];
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  lift: number;
  feather: number;
  crease: number;
  creaseW: number;
}

function makeZone(
  poly: readonly Pt[],
  lift: number,
  feather: number,
  crease = 0,
  creaseW = 0,
): Zone {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const [x, y] of poly) {
    if (x < x0) x0 = x;
    if (y < y0) y0 = y;
    if (x > x1) x1 = x;
    if (y > y1) y1 = y;
  }
  const m = Math.max(feather, creaseW);
  return { poly, x0: x0 - m, y0: y0 - m, x1: x1 + m, y1: y1 + m, lift, feather, crease, creaseW };
}

function zoneAt(z: Zone, x: number, y: number): number {
  if (x < z.x0 || x > z.x1 || y < z.y0 || y > z.y1) return 0;
  const d = insideAndDist(z.poly, x, y);
  let v = 0;
  if (d > 0) v = z.lift * smooth01(d / z.feather);
  if (z.crease !== 0) {
    const a = d < 0 ? -d : d;
    if (a < z.creaseW) v -= z.crease * (1 - a / z.creaseW);
  }
  return v;
}

const ZONES: Zone[] = [
  makeZone(FACE_PTS, 4, 16),
  makeZone(BROW_PTS, 3.5, 8, 1.2, 6),
  makeZone(CRESCENT_PTS, 3, 10, 1, 7),
  makeZone(WING_PTS, 6.5, 12, 2.2, 9),
  makeZone(WINGTIP_PTS, 5, 8, 1.5, 6),
  makeZone(ellipsePts(76.5, 52, 48, 30), 5, 20),
  makeZone(ellipsePts(72, 125, 34, 32), 4, 24),
  makeZone(ellipsePts(79.5, 77, 8, 12), 5, 7),
  makeZone(ellipsePts(54, 59, 16, 16), -4, 12),
  makeZone(ellipsePts(105, 59, 16, 16), -4, 12),
  makeZone(ellipsePts(18, 14, 15, 15), 2.5, 12),
  makeZone(ellipsePts(134, 13, 14, 14), 2.5, 12),
];

// ─── Height field (mark px) ───────────────────────────────────────────────────
const RIM_PX = 11;
const BODY_PX = 18;
const EDGE_TAPER_PX = 20;
const BACK_DOME_PX = 4;

function surfaceZpx(x: number, y: number, dEdge: number): number {
  const taper = smooth01(dEdge / EDGE_TAPER_PX);
  let z = RIM_PX + BODY_PX * taper;
  if (taper > 0 && dEdge > 0) {
    let add = 0;
    for (let i = 0; i < ZONES.length; i++) add += zoneAt(ZONES[i], x, y);
    z += taper * add;
  }
  return z;
}

// ─── Closed shell geometry (front height-field + dome back + rim wall) ────────
const GRID_H_PX = 2.15;

function buildOwlGeometry(): THREE.BufferGeometry {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of SILHOUETTE) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  const H = GRID_H_PX;
  minX -= H;
  minY -= H;
  maxX += H;
  maxY += H;
  const cols = Math.round((maxX - minX) / H) + 1;
  const rows = Math.round((maxY - minY) / H) + 1;

  const idx = new Int32Array(cols * rows).fill(-1);
  const dEdgeArr = new Float32Array(cols * rows);
  const pxX = new Float32Array(cols * rows);
  const pxY = new Float32Array(cols * rows);
  const onContour = new Uint8Array(cols * rows);
  const positions: number[] = [];
  const uvs: number[] = [];
  let frontCount = 0;

  for (let r = 0; r < rows; r++) {
    const y = minY + r * H;
    for (let c = 0; c < cols; c++) {
      const x = minX + c * H;
      const d = insideAndDist(CONTOUR, x, y);
      let vx = x;
      let vy = y;
      let projected = false;
      if (d < 0) {
        if (d < -0.35 * H) continue;
        const [nx, ny] = nearestOnPoly(CONTOUR, x, y);
        const off2 = (nx - x) * (nx - x) + (ny - y) * (ny - y);
        if (off2 > 0.6 * H * (0.6 * H)) continue;
        vx = nx;
        vy = ny;
        projected = true;
      }
      idx[r * cols + c] = frontCount;
      dEdgeArr[frontCount] = d;
      pxX[frontCount] = vx;
      pxY[frontCount] = vy;
      onContour[frontCount] = projected ? 1 : 0;
      const [wx, wy] = toWorld(vx, vy);
      positions.push(wx, wy, surfaceZpx(vx, vy, d) * S);
      uvs.push(vx / MARK_W, 1 - vy / MARK_H);
      frontCount++;
    }
  }

  if (frontCount < 3) throw new Error("OwlCore: empty grid");

  // Back shell: same vertices, shallow dome driven by the stored edge distance.
  for (let i = 0; i < frontCount; i++) {
    const wx = positions[i * 3];
    const wy = positions[i * 3 + 1];
    const bz = -BACK_DOME_PX * smooth01(dEdgeArr[i] / 34) * S;
    positions.push(wx, wy, bz);
    uvs.push(uvs[i * 2], uvs[i * 2 + 1]);
  }

  const indices: number[] = [];
  const directed = new Set<number>();
  const key = (a: number, b: number): number => a * frontCount + b;

  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = idx[r * cols + c];
      const b = idx[r * cols + c + 1];
      const d = idx[(r + 1) * cols + c];
      const e = idx[(r + 1) * cols + c + 1];
      if (a < 0 || b < 0 || d < 0 || e < 0) continue;
      indices.push(a, b, e, a, e, d);
      const A = a + frontCount;
      const B = b + frontCount;
      const D = d + frontCount;
      const E = e + frontCount;
      indices.push(A, E, B, A, D, E);
      directed.add(key(a, b));
      directed.add(key(b, e));
      directed.add(key(e, a));
      directed.add(key(a, e));
      directed.add(key(e, d));
      directed.add(key(d, a));
    }
  }

  // Boundary loop(s): directed front edges with no reverse twin.
  const next = new Map<number, number>();
  for (const k of directed) {
    const a = Math.floor(k / frontCount);
    const b = k - a * frontCount;
    if (!directed.has(key(b, a))) next.set(a, b);
  }
  if (next.size === 0) throw new Error("OwlCore: no boundary");

  // Snap every boundary vertex onto the contour so the outline is a chain of
  // spline chords — never grid stair-steps (rim cells are near-flat, so the
  // vertex moves stay visually invisible away from the silhouette).
  const snap = (i: number): void => {
    if (onContour[i]) return;
    const [nx, ny] = nearestOnPoly(CONTOUR, pxX[i], pxY[i]);
    const [wx, wy] = toWorld(nx, ny);
    const bi = i + frontCount;
    positions[i * 3] = wx;
    positions[i * 3 + 1] = wy;
    positions[i * 3 + 2] = RIM_PX * S;
    positions[bi * 3] = wx;
    positions[bi * 3 + 1] = wy;
    positions[bi * 3 + 2] = 0;
    uvs[i * 2] = nx / MARK_W;
    uvs[i * 2 + 1] = 1 - ny / MARK_H;
    uvs[bi * 2] = nx / MARK_W;
    uvs[bi * 2 + 1] = 1 - ny / MARK_H;
    dEdgeArr[i] = 0;
    onContour[i] = 1;
  };
  for (const i of next.keys()) snap(i);
  for (const i of next.values()) snap(i);

  const visited = new Set<number>();
  const wallQuad = (i: number, j: number): void => {
    const fi = i;
    const fj = j;
    const bi = i + frontCount;
    const bj = j + frontCount;
    indices.push(fi, bi, bj, fi, bj, fj);
  };
  for (const s of next.keys()) {
    if (visited.has(s)) continue;
    const chain: number[] = [];
    let cur: number | undefined = s;
    while (cur !== undefined && !visited.has(cur)) {
      visited.add(cur);
      chain.push(cur);
      cur = next.get(cur);
    }
    for (let i = 0; i + 1 < chain.length; i++) wallQuad(chain[i], chain[i + 1]);
    if (cur === s && chain.length > 1) wallQuad(chain[chain.length - 1], s);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ─── Runtime Canvas2D skins (logo pixel space) ───────────────────────────────
const TEX_W = 1024;
const TEX_H = Math.round((TEX_W * MARK_H) / MARK_W);
const K = TEX_W / MARK_W;

function pathPoly(g: CanvasRenderingContext2D, poly: readonly Pt[]): void {
  g.beginPath();
  g.moveTo(poly[0][0] * K, poly[0][1] * K);
  for (let i = 1; i < poly.length; i++) g.lineTo(poly[i][0] * K, poly[i][1] * K);
  g.closePath();
}

function radialAt(
  g: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  inner: string,
  outer: string,
): void {
  const grad = g.createRadialGradient(cx * K, cy * K, 1, cx * K, cy * K, r * K);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect((cx - r) * K, (cy - r) * K, r * 2 * K, r * 2 * K);
}

function paintAlbedo(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const g = c.getContext("2d")!;

  const base = g.createLinearGradient(0, 0, 0, TEX_H);
  base.addColorStop(0, "#2E4060");
  base.addColorStop(0.5, "#24344B");
  base.addColorStop(1, "#1A2739");
  g.fillStyle = base;
  g.fillRect(0, 0, TEX_W, TEX_H);

  const sheen = g.createRadialGradient(
    TEX_W * 0.5,
    TEX_H * 0.32,
    10,
    TEX_W * 0.5,
    TEX_H * 0.32,
    TEX_W * 0.62,
  );
  sheen.addColorStop(0, "rgba(125,165,235,0.15)");
  sheen.addColorStop(1, "rgba(125,165,235,0)");
  g.fillStyle = sheen;
  g.fillRect(0, 0, TEX_W, TEX_H);

  g.save();
  pathPoly(g, FACE_PTS);
  g.shadowColor = "rgba(60,80,115,0.6)";
  g.shadowBlur = 16;
  const face = g.createLinearGradient(0, TEX_H * 0.18, 0, TEX_H);
  face.addColorStop(0, "#FFFFFF");
  face.addColorStop(0.55, "#F5F9FD");
  face.addColorStop(1, "#E7EEF8");
  g.fillStyle = face;
  g.fill();
  g.restore();

  g.save();
  pathPoly(g, BROW_PTS);
  g.shadowColor = "rgba(8,14,28,0.55)";
  g.shadowBlur = 10;
  g.fillStyle = "#1C2A40";
  g.fill();
  g.restore();

  g.save();
  pathPoly(g, CRESCENT_PTS);
  g.shadowColor = "rgba(8,14,28,0.5)";
  g.shadowBlur = 10;
  g.fillStyle = "#1E2C43";
  g.fill();
  g.restore();

  g.save();
  pathPoly(g, WING_PTS);
  g.shadowColor = "rgba(10,20,50,0.5)";
  g.shadowBlur = 12;
  const wing = g.createLinearGradient(TEX_W * 0.55, TEX_H * 0.45, TEX_W, TEX_H * 0.95);
  wing.addColorStop(0, "#4076EE");
  wing.addColorStop(1, "#2749BE");
  g.fillStyle = wing;
  g.fill();
  g.restore();

  g.save();
  pathPoly(g, WINGTIP_PTS);
  g.fillStyle = "#2A50C8";
  g.fill();
  g.restore();

  radialAt(g, 54, 59, 24, "rgba(8,12,24,0.42)", "rgba(8,12,24,0)");
  radialAt(g, 105, 59, 24, "rgba(8,12,24,0.42)", "rgba(8,12,24,0)");
  radialAt(g, 17, 12, 17, "rgba(10,16,30,0.3)", "rgba(10,16,30,0)");
  radialAt(g, 135, 11, 16, "rgba(10,16,30,0.3)", "rgba(10,16,30,0)");

  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * TEX_W;
    const y = Math.random() * TEX_H;
    g.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.035)";
    g.fillRect(x, y, 1.6, 1.6);
  }

  const vig = g.createRadialGradient(
    TEX_W / 2,
    TEX_H / 2,
    TEX_W * 0.34,
    TEX_W / 2,
    TEX_H / 2,
    TEX_W * 0.78,
  );
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(10,14,24,0.15)");
  g.fillStyle = vig;
  g.fillRect(0, 0, TEX_W, TEX_H);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function paintOrm(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const g = c.getContext("2d")!;

  g.fillStyle = "rgb(255,89,209)";
  g.fillRect(0, 0, TEX_W, TEX_H);

  pathPoly(g, FACE_PTS);
  g.fillStyle = "rgb(255,118,26)";
  g.fill();

  pathPoly(g, BROW_PTS);
  g.fillStyle = "rgb(255,64,235)";
  g.fill();

  pathPoly(g, CRESCENT_PTS);
  g.fillStyle = "rgb(255,70,230)";
  g.fill();

  pathPoly(g, WING_PTS);
  g.fillStyle = "rgb(255,76,224)";
  g.fill();

  pathPoly(g, WINGTIP_PTS);
  g.fillStyle = "rgb(255,76,224)";
  g.fill();

  radialAt(g, 54, 59, 24, "rgba(255,168,150,0.6)", "rgba(255,168,150,0)");
  radialAt(g, 105, 59, 24, "rgba(255,168,150,0.6)", "rgba(255,168,150,0)");

  for (let i = 0; i < 36; i++) {
    radialAt(
      g,
      Math.random() * MARK_W,
      Math.random() * MARK_H,
      10 + Math.random() * 26,
      Math.random() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.045)",
      "rgba(0,0,0,0)",
    );
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function paintEyeTexture(): THREE.CanvasTexture {
  const W = 512;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const cx = 128;
  const cy = 128;

  const sclera = g.createLinearGradient(0, 0, 0, H);
  sclera.addColorStop(0, "#FFFFFF");
  sclera.addColorStop(1, "#E8EEF7");
  g.fillStyle = sclera;
  g.fillRect(0, 0, W, H);

  const iris = g.createRadialGradient(cx, cy, 36, cx, cy, 100);
  iris.addColorStop(0, "#3B82F6");
  iris.addColorStop(0.55, "#2C5FD6");
  iris.addColorStop(0.85, "#1D4ED8");
  iris.addColorStop(1, "#152C6B");
  g.fillStyle = iris;
  g.beginPath();
  g.arc(cx, cy, 100, 0, Math.PI * 2);
  g.fill();

  g.save();
  g.strokeStyle = "rgba(147,197,253,0.16)";
  g.lineWidth = 2;
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44);
    g.lineTo(cx + Math.cos(a) * 90, cy + Math.sin(a) * 90);
    g.stroke();
  }
  g.restore();

  g.strokeStyle = "rgba(10,16,32,0.9)";
  g.lineWidth = 12;
  g.beginPath();
  g.arc(cx, cy, 94, 0, Math.PI * 2);
  g.stroke();

  g.fillStyle = "#0A1020";
  g.beginPath();
  g.arc(cx, cy, 74, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = "rgba(255,255,255,0.95)";
  g.beginPath();
  g.arc(cx + 30, cy - 26, 19, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(255,255,255,0.5)";
  g.beginPath();
  g.arc(cx - 22, cy + 24, 9, 0, Math.PI * 2);
  g.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ─── Eyes: embedded globes with painted irises, gaze and lids ────────────────
const RG_PX = 12.5;
const PROTRUDE_PX = 8;
const LID_U_OPEN = -0.7;
const LID_U_CLOSED = 0.7;
const LID_L_OPEN = 0.17;
const LID_L_CLOSED = -0.87;

interface GazeState {
  tx: number;
  ty: number;
  x: number;
  y: number;
}

interface BlinkState {
  t: number;
  phase: number;
  next: number;
}

interface EyeProps {
  cx: number;
  cy: number;
  gaze: { current: GazeState };
  blink: { current: BlinkState };
  tex: THREE.Texture;
}

function Eye({ cx, cy, gaze, blink, tex }: EyeProps) {
  const upperRef = useRef<THREE.Mesh>(null);
  const lowerRef = useRef<THREE.Mesh>(null);
  const globeRef = useRef<THREE.Mesh>(null);

  const { globeGeo, upperGeo, lowerGeo, globeMat, lidMat, position } = useMemo(() => {
    const rg = RG_PX * S;
    const g = new THREE.SphereGeometry(rg, 24, 16);
    const u = new THREE.SphereGeometry(rg * 1.06, 24, 8, 0, Math.PI * 2, 0, 1.309);
    const l = new THREE.SphereGeometry(
      rg * 1.035,
      24,
      6,
      0,
      Math.PI * 2,
      Math.PI - 0.698,
      0.698,
    );
    const gm = new THREE.MeshPhysicalMaterial({
      map: tex,
      roughness: 0.2,
      metalness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.25,
    });
    const lm = new THREE.MeshPhysicalMaterial({
      color: "#E9EFF8",
      roughness: 0.42,
      metalness: 0.05,
      clearcoat: 0.55,
      clearcoatRoughness: 0.3,
      envMapIntensity: 1,
    });
    const dEdge = insideAndDist(CONTOUR, cx, cy);
    const zFloor = surfaceZpx(cx, cy, dEdge);
    const [wx, wy] = toWorld(cx, cy);
    const pos: [number, number, number] = [
      wx,
      wy,
      (zFloor + PROTRUDE_PX - RG_PX) * S,
    ];
    return { globeGeo: g, upperGeo: u, lowerGeo: l, globeMat: gm, lidMat: lm, position: pos };
  }, [cx, cy, tex]);

  useFrame(() => {
    const gz = gaze.current;
    if (globeRef.current) {
      globeRef.current.rotation.y = gz.x;
      globeRef.current.rotation.x = gz.y;
    }
    const t = blink.current.t;
    if (upperRef.current) upperRef.current.rotation.x = LID_U_OPEN + t * (LID_U_CLOSED - LID_U_OPEN);
    if (lowerRef.current) lowerRef.current.rotation.x = LID_L_OPEN + t * (LID_L_CLOSED - LID_L_OPEN);
  });

  return (
    <group position={position}>
      <mesh ref={globeRef} geometry={globeGeo} material={globeMat} />
      <mesh ref={upperRef} geometry={upperGeo} material={lidMat} />
      <mesh ref={lowerRef} geometry={lowerGeo} material={lidMat} />
    </group>
  );
}

// ─── Blink timing (corporate: quick, subtle, synchronized) ───────────────────
const BLINK_DUR = 0.42;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function blinkCurve(p: number): number {
  if (p < 0.4) return easeInOutCubic(p / 0.4);
  if (p < 0.52) return 1;
  return easeInOutCubic(1 - (p - 0.52) / 0.48);
}

declare global {
  interface Window {
    __owlPose?: (yawDeg: number, pitchDeg: number) => void;
    __owlBlink?: () => void;
  }
}

// ─── Main component ───────────────────────────────────────────────────────────
export function OwlCore() {
  const groupRef = useRef<THREE.Group>(null);
  const pose = useRef({ ty: 0, tp: 0, y: 0, p: 0, locked: false });
  const gaze = useRef<GazeState>({ tx: 0, ty: 0, x: 0, y: 0 });
  const blink = useRef<BlinkState>({ t: 0, phase: -1, next: 3.5 });

  const bodyGeo = useMemo(() => buildOwlGeometry(), []);
  const albedo = useMemo(() => paintAlbedo(), []);
  const orm = useMemo(() => paintOrm(), []);
  const eyeTex = useMemo(() => paintEyeTexture(), []);
  const bodyMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: albedo,
        metalnessMap: orm,
        roughnessMap: orm,
        metalness: 1,
        roughness: 1,
        clearcoat: 0.5,
        clearcoatRoughness: 0.28,
        envMapIntensity: 1.05,
      }),
    [albedo, orm],
  );

  useEffect(() => {
    const shot = new URLSearchParams(window.location.search).has("owlshot");
    const onMove = (e: PointerEvent) => {
      if (pose.current.locked) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pose.current.ty = nx * 0.18;
      pose.current.tp = ny * 0.1;
      gaze.current.tx = nx * 0.1;
      gaze.current.ty = ny * 0.06;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    if (shot) {
      blink.current.next = Number.POSITIVE_INFINITY;
      window.__owlPose = (yawDeg: number, pitchDeg: number) => {
        pose.current.locked = true;
        pose.current.ty = (yawDeg * Math.PI) / 180;
        pose.current.tp = (pitchDeg * Math.PI) / 180;
        pose.current.y = pose.current.ty;
        pose.current.p = pose.current.tp;
        gaze.current.tx = 0;
        gaze.current.ty = 0;
        gaze.current.x = 0;
        gaze.current.y = 0;
      };
      window.__owlBlink = () => {
        blink.current.phase = 0;
        blink.current.t = 0;
      };
    }
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (shot) {
        delete window.__owlPose;
        delete window.__owlBlink;
      }
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    const ps = pose.current;
    if (!ps.locked) {
      ps.y += (ps.ty - ps.y) * 0.06;
      ps.p += (ps.tp - ps.p) * 0.06;
    }

    const gz = gaze.current;
    gz.x += (gz.tx - gz.x) * 0.08;
    gz.y += (gz.ty - gz.y) * 0.08;

    const b = blink.current;
    if (b.phase >= 0) {
      b.phase += dt / BLINK_DUR;
      if (b.phase >= 1) {
        b.phase = -1;
        b.t = 0;
        b.next = 4 + Math.random() * 3.5;
      } else {
        b.t = blinkCurve(b.phase);
      }
    } else {
      b.next -= dt;
      if (b.next <= 0) {
        b.phase = 0;
        b.t = blinkCurve(0);
      }
    }

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.55) * 0.045;
      groupRef.current.rotation.y = ps.y;
      groupRef.current.rotation.x = ps.p;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={bodyGeo} material={bodyMat} />
      <Eye cx={54} cy={59} gaze={gaze} blink={blink} tex={eyeTex} />
      <Eye cx={105} cy={59} gaze={gaze} blink={blink} tex={eyeTex} />
    </group>
  );
}
