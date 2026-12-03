"use client";

import * as THREE from "three";

/**
 * Procedural studio environment (Phase 5.5.2a) — a small equirect gradient
 * with softbox bands, baked once through PMREMGenerator into
 * `scene.environment`. Gives the metallic navy / azure surfaces structured
 * reflections without any external HDRI asset.
 *
 * Called from the Canvas `onCreated` callback; returns a dispose function.
 * Verification toggle: `?owlnoenv=1` skips the environment (A/B captures).
 */
export function setupStudioEnv(gl: THREE.WebGLRenderer, scene: THREE.Scene): () => void {
  if (new URLSearchParams(window.location.search).has("owlnoenv")) {
    return () => {};
  }

  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const g = c.getContext("2d")!;

  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "#F6FAFF");
  grad.addColorStop(0.35, "#CFDFF6");
  grad.addColorStop(0.58, "#93A9CB");
  grad.addColorStop(1, "#17212F");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 128);

  g.save();
  g.shadowColor = "rgba(255,255,255,0.9)";
  g.shadowBlur = 10;
  g.fillStyle = "rgba(255,255,255,0.95)";
  g.fillRect(38, 8, 72, 26);
  g.fillStyle = "rgba(220,235,255,0.5)";
  g.fillRect(152, 16, 48, 22);
  g.fillStyle = "rgba(90,150,255,0.4)";
  g.fillRect(214, 54, 32, 36);
  g.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(gl);
  const rt = pmrem.fromEquirectangular(tex);
  scene.environment = rt.texture;
  tex.dispose();
  pmrem.dispose();

  return () => {
    scene.environment = null;
    rt.dispose();
  };
}
