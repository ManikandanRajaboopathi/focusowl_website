"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

/**
 * Three placeholder ecosystem nodes orbiting the inner silver path — a small
 * number of markers for this phase only. The complete AI / SaaS / Cloud /
 * Software Engineering / Automation ecosystem choreography belongs to Phase
 * 5.5.2 (not implemented in 5.5.1).
 *
 * The orbit plane matches OrbitPaths ring 1 (`rotation={[1.25, 0, 0.25]}`),
 * so the nodes travel along the visible silver path.
 */

const NODES = [
  { color: "#1E60F2", phase: 0 },
  { color: "#6366F1", phase: (2 * Math.PI) / 3 },
  { color: "#0EA5E9", phase: (4 * Math.PI) / 3 },
] as const;

export function PlaceholderNodes() {
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.z = state.clock.elapsedTime * 0.12;
    }
  });

  return (
    <group rotation={[1.25, 0, 0.25]}>
      <group ref={orbitRef}>
        {NODES.map((node) => (
          <mesh
            key={node.color}
            position={[
              Math.cos(node.phase) * 1.75,
              Math.sin(node.phase) * 1.75,
              0,
            ]}
          >
            <octahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.18}
              metalness={0.35}
              roughness={0.35}
              flatShading
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
