"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OwlCore } from "./OwlCore";
import { OrbitPaths } from "./OrbitPaths";
import { PlaceholderNodes } from "./PlaceholderNodes";
import { SceneLights } from "./SceneLights";
import { setupStudioEnv } from "./StudioEnv";

/**
 * R3F canvas for the Home hero brand sculpture (Phase 5.5.2a).
 * Client-only (loaded via `next/dynamic` with `ssr: false` from
 * `EcosystemScene`). Decorative: the canvas is `aria-hidden` and
 * `pointer-events-none` in the DOM layer above it.
 *
 * `active` drives `frameloop`: "always" while visible, "never" while
 * suspended (offscreen / hidden tab) — no continuous rendering when idle.
 * Context loss is detected in the frame loop (`isContextLost()`), which
 * cannot fire during intentional R3F teardown (an unmounting scene renders
 * no further frames).
 */

interface EcosystemCanvasProps {
  /** False while suspended (offscreen or hidden tab). */
  active: boolean;
  /** Called after the first painted frame. */
  onReady: () => void;
  /** Called when the WebGL context is lost while the scene is live. */
  onContextLost: () => void;
}

interface WindowWithProbe {
  __owlFrames?: number;
  __owlInfo?: { calls: number; triangles: number; dpr: number };
}

/** Verification probe: per-frame counters + context-loss detection (see ANIMATION_ARCHITECTURE.md). */
function FrameProbe({ onContextLost }: { onContextLost: () => void }) {
  useFrame((state) => {
    const w = window as WindowWithProbe;
    w.__owlFrames = (w.__owlFrames ?? 0) + 1;
    const gl = state.gl as THREE.WebGLRenderer;
    const render = gl.info.render;
    w.__owlInfo = {
      calls: render.calls,
      triangles: render.triangles,
      dpr: gl.getPixelRatio(),
    };
    if (gl.getContext().isContextLost()) onContextLost();
  });
  return null;
}

export default function EcosystemCanvas({
  active,
  onReady,
  onContextLost,
}: EcosystemCanvasProps) {
  const readyRef = useRef(false);
  const envCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => () => envCleanupRef.current?.(), []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{
        antialias: true,
        alpha: true,
        stencil: false,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 5.4], fov: 40, near: 0.1, far: 40 }}
      onCreated={({ gl, scene }) => {
        gl.setClearAlpha(0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.15;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        envCleanupRef.current = setupStudioEnv(gl, scene);
        if (!readyRef.current) {
          readyRef.current = true;
          requestAnimationFrame(() => requestAnimationFrame(() => onReady()));
        }
      }}
    >
      <SceneLights />
      <OrbitPaths />
      <OwlCore />
      <PlaceholderNodes />
      <FrameProbe onContextLost={onContextLost} />
    </Canvas>
  );
}
