"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { SceneFallback } from "./SceneFallback";

/**
 * Progressive-enhancement boundary for the Home hero 3D ecosystem stage
 * (Phase 5.5.1 — Three.js foundation & brand geometry prototype).
 *
 * The CSS stage (`SceneFallback`) is always the base layer and renders in the
 * initial HTML. The Three.js canvas is loaded client-only (`ssr: false`) and
 * only mounted when ALL of the following hold:
 *   - WebGL context available,
 *   - viewport >= 1024px (lg) — static fallback on mobile during 5.5.1,
 *   - `prefers-reduced-motion: reduce` not set,
 *   - no prior initialization failure / context loss.
 *
 * The render loop is suspended (`frameloop="never"`) while the stage is
 * offscreen or the tab is hidden, and tears down all listeners on unmount.
 * The canvas is decorative (`aria-hidden`, `pointer-events-none`): no
 * meaningful content or navigation depends on it.
 */

const EcosystemCanvas = dynamic(() => import("./scene/EcosystemCanvas"), {
  ssr: false,
  loading: () => null,
});

const noopSubscribe = () => () => {};

/* Cached media queries so `matchMedia` is not re-created per snapshot. */
const mediaQueryCache = new Map<string, MediaQueryList>();
function getMediaQuery(query: string): MediaQueryList {
  let mq = mediaQueryCache.get(query);
  if (!mq) {
    mq = window.matchMedia(query);
    mediaQueryCache.set(query, mq);
  }
  return mq;
}

function subscribeMediaQuery(query: string) {
  return (onChange: () => void) => {
    const mq = getMediaQuery(query);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  };
}

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    useCallback((onChange) => subscribeMediaQuery(query)(onChange), [query]),
    useCallback(() => getMediaQuery(query).matches, [query]),
    () => false,
  );
}

function useDocumentHidden(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      document.addEventListener("visibilitychange", onChange);
      return () => document.removeEventListener("visibilitychange", onChange);
    },
    () => document.hidden,
    () => false,
  );
}

/* One-time WebGL capability probe (cached for the page lifetime). */
let webglSupport: boolean | null = null;
function detectWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2") as WebGL2RenderingContext | null) ??
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) {
      webglSupport = false;
      return false;
    }
    const lose = gl.getExtension("WEBGL_lose_context");
    lose?.loseContext();
    webglSupport = true;
    return true;
  } catch {
    webglSupport = false;
    return false;
  }
}

function useWebGLAvailable(): boolean {
  return useSyncExternalStore(noopSubscribe, detectWebGL, () => false);
}

interface SceneErrorBoundaryProps {
  onError: () => void;
  children: ReactNode;
}

class SceneErrorBoundary extends Component<SceneErrorBoundaryProps> {
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.props.children;
  }
}

interface CanvasLayerProps {
  active: boolean;
  onReady: () => void;
  onContextLost: () => void;
  onError: () => void;
  onUnmount: () => void;
}

/** Owns the canvas DOM layer; resets `sceneActive` when the layer unmounts. */
function CanvasLayer({
  active,
  onReady,
  onContextLost,
  onError,
  onUnmount,
}: CanvasLayerProps) {
  useEffect(() => onUnmount, [onUnmount]);
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
      <SceneErrorBoundary onError={onError}>
        <EcosystemCanvas
          active={active}
          onReady={onReady}
          onContextLost={onContextLost}
        />
      </SceneErrorBoundary>
    </div>
  );
}

export function EcosystemScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  const webglOk = useWebGLAvailable();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const tabHidden = useDocumentHidden();
  const [sceneActive, setSceneActive] = useState(false);
  const [failed, setFailed] = useState(false);
  // Progressive enhancement: the 3D layer (dynamic chunk + WebGL init) only
  // starts after `window.load` + an idle slot, so it never competes with the
  // initial paint/LCP path. The CSS fallback renders in the meantime.
  const [enhanced, setEnhanced] = useState(false);

  const showCanvas =
    webglOk && desktop && !reducedMotion && !failed && enhanced;
  const renderActive = showCanvas && inView && !tabHidden;

  useEffect(() => {
    let done = false;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    const startIdle = () => {
      if (done) return;
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(
          () => {
            if (!done) setEnhanced(true);
          },
          { timeout: 1500 },
        );
      } else {
        // Safari fallback: no requestIdleCallback — short delay after load.
        timeoutId = setTimeout(() => {
          if (!done) setEnhanced(true);
        }, 800);
      }
    };
    if (document.readyState === "complete") startIdle();
    else window.addEventListener("load", startIdle, { once: true });
    return () => {
      done = true;
      window.removeEventListener("load", startIdle);
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleReady = useCallback(() => setSceneActive(true), []);
  // Context loss is detected inside the frame loop (EcosystemCanvas probe):
  // R3F force-loses the context on unmount, but an unmounting scene renders
  // no further frames, so teardown cannot be mistaken for a real failure.
  const handleContextLost = useCallback(() => {
    setSceneActive(false);
    setFailed(true);
  }, []);
  const handleFailure = useCallback(() => {
    setSceneActive(false);
    setFailed(true);
  }, []);
  const handleUnmount = useCallback(() => setSceneActive(false), []);

  return (
    <div
      ref={wrapRef}
      data-scene-state={failed ? "failed" : showCanvas ? "canvas" : "fallback"}
      className="absolute inset-0 flex items-center justify-center"
    >
      <SceneFallback sceneActive={sceneActive} />
      {showCanvas && (
        <CanvasLayer
          active={renderActive}
          onReady={handleReady}
          onContextLost={handleContextLost}
          onError={handleFailure}
          onUnmount={handleUnmount}
        />
      )}
    </div>
  );
}
