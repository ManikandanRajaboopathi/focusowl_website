"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Logo-derived brand geometry for the Home hero (Phase 5.5.1 final refinement).
 *
 * Rebuilds the Focus Owl mark as a layered relief with smooth curved contours,
 * gently domed surfaces and a polished metal / satin ceramic hybrid finish.
 * Geometry is derived from the official mark — proportions are preserved.
 *
 * Decorative only — must not replace or redefine the official logo asset.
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

const PUPIL_R: readonly Pt[] = [
  [114.0, 51.25], [115.75, 54.0], [115.75, 62.0], [111.25, 67.5], [107.0, 69.0],
  [101.0, 68.75], [95.5, 64.25], [94.0, 59.75], [96.75, 56.5], [98.5, 56.0],
  [100.75, 58.0], [103.0, 57.75], [104.0, 56.25], [103.0, 52.5], [109.75, 49.0],
  [112.0, 49.25],
];

const PUPIL_L: readonly Pt[] = [
  [47.0, 49.25], [49.25, 49.0], [56.0, 52.5], [55.0, 56.25], [56.0, 57.75],
  [58.25, 58.0], [60.5, 56.0], [62.25, 56.5], [65.0, 59.75], [63.5, 64.25],
  [58.0, 68.75], [52.0, 69.0], [47.75, 67.5], [43.25, 62.0], [43.25, 54.0],
  [45.0, 51.25],
];

const GLINT_R: readonly Pt[] = [
  [109.25, 55.0], [110.0, 54.25], [113.0, 54.0], [114.0, 54.75],
  [113.75, 57.0], [112.25, 58.0], [110.0, 57.75], [109.0, 56.5],
];

const GLINT_L: readonly Pt[] = [
  [50.0, 56.5], [49.0, 57.75], [46.75, 58.0], [45.25, 57.0],
  [45.0, 54.75], [46.0, 54.0], [49.0, 54.25], [49.75, 55.0],
];

// ─── Coordinate transform ─────────────────────────────────────────────────────
// Mark crop is 153×185 px; center at (76.5, 92.5); scale S units/px.
const S = 0.0095;
const CX = 76.5;
const CY = 92.5;

function toWorld(px: number, py: number): [number, number] {
  return [(px - CX) * S, (CY - py) * S];
}

// ─── Shape → smooth closed THREE.Shape ────────────────────────────────────────
// Quadratic-midpoint spline: removes raster steps while preserving contour.
function ptsToShape(pts: readonly Pt[]): THREE.Shape {
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    area += x1 * y2 - x2 * y1;
  }
  const ordered = area < 0 ? [...pts].reverse() : pts;
  const wp = ordered.map(([px, py]) => toWorld(px, py));
  const n = wp.length;
  const mid = (a: [number, number], b: [number, number]): [number, number] => [
    (a[0] + b[0]) / 2,
    (a[1] + b[1]) / 2,
  ];
  const shape = new THREE.Shape();
  const start = mid(wp[n - 1], wp[0]);
  shape.moveTo(start[0], start[1]);
  for (let i = 0; i < n; i++) {
    const cur = wp[i];
    const m = mid(cur, wp[(i + 1) % n]);
    shape.quadraticCurveTo(cur[0], cur[1], m[0], m[1]);
  }
  shape.closePath();
  return shape;
}

// ─── Gentle convex doming of front faces ──────────────────────────────────────
function applyDome(
  geo: THREE.ExtrudeGeometry,
  bevelThickness: number,
  dome: number,
): THREE.ExtrudeGeometry {
  if (dome <= 0) return geo;
  const pos = geo.getAttribute("position") as THREE.BufferAttribute;
  geo.computeBoundingBox();
  const maxZ = geo.boundingBox?.max.z ?? 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < pos.count; i++) {
    cx += pos.getX(i);
    cy += pos.getY(i);
  }
  cx /= pos.count;
  cy /= pos.count;
  let maxR = 1e-6;
  for (let i = 0; i < pos.count; i++) {
    const r = Math.hypot(pos.getX(i) - cx, pos.getY(i) - cy);
    if (r > maxR) maxR = r;
  }
  const band = Math.max(bevelThickness * 1.5, 1e-4);
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    if (z < maxZ - band) continue;
    const r = Math.hypot(pos.getX(i) - cx, pos.getY(i) - cy) / maxR;
    const radial = Math.max(0, 1 - r * r);
    const depth = Math.min(1, Math.max(0, (z - (maxZ - band)) / band));
    pos.setZ(i, z + dome * radial * (0.35 + 0.65 * depth));
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

// ─── Extrude options (higher bevel segments = rounded edges) ──────────────────
const BEVEL = {
  bevelEnabled: true,
  bevelThickness: 0.009,
  bevelSize: 0.007,
  bevelSegments: 2,
  curveSegments: 2,
} as const;

const BEVEL_SMALL = {
  bevelEnabled: true,
  bevelThickness: 0.004,
  bevelSize: 0.003,
  bevelSegments: 2,
  curveSegments: 2,
} as const;

// ─── Layer depths (world z) — clear separation, no coplanar faces ─────────────
const Z_BACK = 0.0;
const D_BACK = 0.13;
const Z_FACE = 0.138;
const D_FACE = 0.03;
const Z_ACCENT = 0.174;
const D_ACCENT = 0.036;
const Z_WING = 0.174;
const D_WING = 0.04;
const Z_PUPIL = 0.176;
const D_PUPIL = 0.024;
const Z_IRIS = 0.176;
const Z_RING = 0.204;
const Z_GLINT = 0.206;
const D_GLINT = 0.008;

// ─── Material presets (polished metal / satin ceramic hybrid) ─────────────────
const NAVY = "#24344B";
const WHITE = "#F8FAFD";
const AZURE = "#2C5FD6";

interface MatProps {
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  reflectivity: number;
}

const MAT_NAVY: MatProps = {
  metalness: 0.52,
  roughness: 0.26,
  clearcoat: 0.72,
  clearcoatRoughness: 0.18,
  reflectivity: 0.6,
};
const MAT_CERAMIC: MatProps = {
  metalness: 0.06,
  roughness: 0.34,
  clearcoat: 0.85,
  clearcoatRoughness: 0.22,
  reflectivity: 0.5,
};
const MAT_AZURE: MatProps = {
  metalness: 0.56,
  roughness: 0.27,
  clearcoat: 0.74,
  clearcoatRoughness: 0.2,
  reflectivity: 0.6,
};
const MAT_PUPIL: MatProps = {
  metalness: 0.42,
  roughness: 0.19,
  clearcoat: 0.9,
  clearcoatRoughness: 0.12,
  reflectivity: 0.65,
};

interface LayerMeshProps {
  pts: readonly Pt[];
  z: number;
  depth: number;
  color: string;
  mat: MatProps;
  dome?: number;
  bevel?: typeof BEVEL | typeof BEVEL_SMALL;
}

function LayerMesh({
  pts,
  z,
  depth,
  color,
  mat,
  dome = 0,
  bevel = BEVEL,
}: LayerMeshProps) {
  const geometry = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(ptsToShape(pts), {
      depth,
      ...bevel,
    });
    return applyDome(geo, bevel.bevelThickness, dome);
  }, [pts, depth, bevel, dome]);

  return (
    <mesh geometry={geometry} position={[0, 0, z]}>
      <meshPhysicalMaterial
        color={color}
        metalness={mat.metalness}
        roughness={mat.roughness}
        clearcoat={mat.clearcoat}
        clearcoatRoughness={mat.clearcoatRoughness}
        reflectivity={mat.reflectivity}
      />
    </mesh>
  );
}

// ─── Layered eye: iris disc + animated outer ring ─────────────────────────────
function IrisRing({ cx, cy, radius }: { cx: number; cy: number; radius: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      const mat = ref.current.material as THREE.MeshPhysicalMaterial;
      mat.emissiveIntensity = 0.32 + Math.sin(state.clock.elapsedTime * 0.9) * 0.12;
    }
  });
  const [wx, wy] = toWorld(cx, cy);
  return (
    <mesh ref={ref} position={[wx, wy, Z_RING]}>
      <torusGeometry args={[radius * S, 0.006, 6, 24]} />
      <meshPhysicalMaterial
        color="#3B82F6"
        emissive="#2563EB"
        emissiveIntensity={0.32}
        metalness={0.42}
        roughness={0.24}
        clearcoat={0.8}
        clearcoatRoughness={0.16}
      />
    </mesh>
  );
}

function IrisDisc({ cx, cy, radius }: { cx: number; cy: number; radius: number }) {
  const [wx, wy] = toWorld(cx, cy);
  return (
    <mesh position={[wx, wy, Z_IRIS]}>
      <circleGeometry args={[radius * S, 28]} />
      <meshStandardMaterial
        color="#1D4ED8"
        metalness={0.45}
        roughness={0.26}
      />
    </mesh>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export function OwlCore() {
  const groupRef = useRef<THREE.Group>(null);
  const targetYaw = useRef(0);
  const targetPitch = useRef(0);
  const currentYaw = useRef(0);
  const currentPitch = useRef(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetYaw.current = nx * 0.18;
      targetPitch.current = ny * 0.1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    currentYaw.current += (targetYaw.current - currentYaw.current) * 0.06;
    currentPitch.current += (targetPitch.current - currentPitch.current) * 0.06;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.55) * 0.045;
      groupRef.current.rotation.y = currentYaw.current;
      groupRef.current.rotation.x = currentPitch.current;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Navy back plate */}
      <LayerMesh
        pts={SILHOUETTE}
        z={Z_BACK}
        depth={D_BACK}
        color={NAVY}
        mat={MAT_NAVY}
        dome={0.012}
      />

      {/* 2. White ceramic face */}
      <LayerMesh
        pts={WHITE_FACE}
        z={Z_FACE}
        depth={D_FACE}
        color={WHITE}
        mat={MAT_CERAMIC}
        dome={0.016}
      />

      {/* 3a. Brow + horns — defined metallic contour */}
      <LayerMesh
        pts={BROW_HORNS}
        z={Z_ACCENT}
        depth={D_ACCENT}
        color={NAVY}
        mat={MAT_NAVY}
        dome={0.006}
      />

      {/* 3b. Crescent + lids + beak */}
      <LayerMesh
        pts={CRESCENT_BODY}
        z={Z_ACCENT}
        depth={D_ACCENT}
        color={NAVY}
        mat={MAT_NAVY}
        dome={0.008}
      />

      {/* 4a/b. Azure wing — premium metallic finish */}
      <LayerMesh
        pts={WING_MAIN}
        z={Z_WING}
        depth={D_WING}
        color={AZURE}
        mat={MAT_AZURE}
        dome={0.012}
      />
      <LayerMesh
        pts={WING_TIP}
        z={Z_WING}
        depth={D_WING}
        color={AZURE}
        mat={MAT_AZURE}
        dome={0.006}
        bevel={BEVEL_SMALL}
      />

      {/* 5. Eyes — iris disc, pupil, animated ring, glint */}
      <IrisDisc cx={105} cy={59} radius={11.5} />
      <IrisDisc cx={54} cy={59} radius={11.5} />
      <LayerMesh
        pts={PUPIL_R}
        z={Z_PUPIL}
        depth={D_PUPIL}
        color="#0F172A"
        mat={MAT_PUPIL}
        dome={0.004}
        bevel={BEVEL_SMALL}
      />
      <LayerMesh
        pts={PUPIL_L}
        z={Z_PUPIL}
        depth={D_PUPIL}
        color="#0F172A"
        mat={MAT_PUPIL}
        dome={0.004}
        bevel={BEVEL_SMALL}
      />
      <IrisRing cx={105} cy={59} radius={12} />
      <IrisRing cx={54} cy={59} radius={12} />

      {/* Optical highlights */}
      <LayerMesh
        pts={GLINT_R}
        z={Z_GLINT}
        depth={D_GLINT}
        color="#FFFFFF"
        mat={{ metalness: 0, roughness: 0.12, clearcoat: 0, clearcoatRoughness: 0.05, reflectivity: 0.3 }}
        bevel={BEVEL_SMALL}
      />
      <LayerMesh
        pts={GLINT_L}
        z={Z_GLINT}
        depth={D_GLINT}
        color="#FFFFFF"
        mat={{ metalness: 0, roughness: 0.12, clearcoat: 0, clearcoatRoughness: 0.05, reflectivity: 0.3 }}
        bevel={BEVEL_SMALL}
      />
    </group>
  );
}
