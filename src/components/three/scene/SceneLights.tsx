"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { PointLight, DirectionalLight } from "three";

/**
 * Lightweight studio lighting for the logo-derived owl relief.
 * Soft key, balanced cool fill, a gentle rim for layer separation and a
 * subtle azure accent near the face. No shadow maps, HDRI or postprocessing.
 * Intensities breathe slowly via useFrame (Phase 5.5.1 motion preserved).
 */
export function SceneLights() {
  const keyRef = useRef<DirectionalLight>(null);
  const rimRef = useRef<DirectionalLight>(null);
  const pointRef = useRef<PointLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (keyRef.current) {
      keyRef.current.intensity = 1.3 + Math.sin(t * 0.4) * 0.08;
    }
    if (rimRef.current) {
      rimRef.current.intensity = 0.62 + Math.sin(t * 0.32 + 0.8) * 0.06;
    }
    if (pointRef.current) {
      pointRef.current.intensity = 1.25 + Math.sin(t * 0.55 + 1.2) * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.72} color="#F8FAFC" />
      <directionalLight
        ref={keyRef}
        position={[3.5, 4, 5]}
        intensity={1.3}
        color="#FFFFFF"
      />
      <directionalLight
        position={[-4, -1.5, 2]}
        intensity={0.5}
        color="#BFDBFE"
      />
      <directionalLight
        ref={rimRef}
        position={[0, 2.5, -3]}
        intensity={0.62}
        color="#DBEAFE"
      />
      <pointLight
        ref={pointRef}
        position={[0, 0.4, 2.6]}
        intensity={1.25}
        distance={9}
        color="#3B82F6"
      />
    </>
  );
}
