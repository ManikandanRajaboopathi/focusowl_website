/**
 * Two thin orbital paths around the core: silver + azure, low opacity,
 * no lighting cost (`meshBasicMaterial`). Static geometry — motion comes from
 * the orbiting placeholder nodes (restraint: no continuous ring spinning,
 * which would be invisible on a uniform torus anyway).
 */
export function OrbitPaths() {
  return (
    <>
      <mesh rotation={[1.25, 0, 0.25]}>
        <torusGeometry args={[1.75, 0.008, 6, 120]} />
        <meshBasicMaterial
          color="#94A3B8"
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[1.05, 0.15, -0.35]}>
        <torusGeometry args={[2.25, 0.006, 6, 140]} />
        <meshBasicMaterial
          color="#1E60F2"
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
