"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { routes } from "@/lib/site";
import { Icon } from "@/components/ui";
import { EcosystemScene } from "@/components/three";

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty("--mouse-x", x.toFixed(3));
    stage.style.setProperty("--mouse-y", (-y).toFixed(3));
  }, []);

  const handleMouseLeave = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--mouse-x", "0");
    stage.style.setProperty("--mouse-y", "0");
  }, []);

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }, []);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  return (
    <>
      <section
        id="hero-section"
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-slate-100/50 pt-14 md:pt-20 lg:pt-24 pb-16 md:pb-24"
      >
        <div className="tech-grid-pattern absolute inset-0 opacity-70 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute top-12 left-1/4 w-[600px] h-[350px] bg-gradient-to-b from-blue-100/40 via-sky-100/20 to-transparent rounded-full blur-[110px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-20 right-10 w-[550px] h-[450px] bg-indigo-100/35 rounded-full blur-[130px] pointer-events-none"
          aria-hidden="true"
        />

        {/* xl (1440) on desktop: justified for headline + ecosystem prominence; mobile/tablet keep export 1280 behavior via fluid max */}
        <div className="max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-10 items-center min-h-[580px] xl:min-h-[660px]">
            {/* LEFT: content */}
            <div className="lg:col-span-5 xl:col-span-5 flex flex-col space-y-7 text-left">
              <div className="inline-flex items-center gap-2.5 bg-white/90 backdrop-blur-md border border-slate-200/90 px-4 py-1.5 rounded-full shadow-sm hover:border-blue-300 transition-colors w-fit">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
                </span>
                <span className="text-xs font-semibold tracking-wide text-slate-700">
                  Enterprise AI &amp; Modern Solutions
                </span>
                <span className="text-[10px] font-bold uppercase text-blue-700 px-1.5 py-0.5 bg-blue-50 border border-blue-100/80 rounded">
                  v4.8
                </span>
              </div>

              <h1 className="font-headline text-4xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-extrabold tracking-tight text-slate-900 leading-[1.1] xl:leading-[1.08]">
                Precision Engineering for{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
                  Next-Gen Enterprise Tech
                </span>
              </h1>

              <p className="font-body text-base sm:text-lg lg:text-xl text-slate-600 max-w-xl xl:max-w-[36rem] leading-relaxed">
                Focus Owl Tech empowers high-growth companies with intelligent
                autonomic computation, adaptive data engineering, and
                transformative digital operating platforms.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="#products-portfolio"
                  className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-7 py-3.5 rounded-xl shadow-[0_4px_16px_rgba(30,96,242,0.35)] hover:shadow-[0_8px_24px_rgba(30,96,242,0.45)] transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Products</span>
                  <Icon name="arrow_forward" className="text-lg" />
                </Link>
                <button
                  type="button"
                  onClick={openDialog}
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600 bg-white border border-slate-200/90 px-6 py-3.5 rounded-xl shadow-sm hover:border-slate-300 hover:bg-slate-50 transition-all"
                >
                  <Icon name="play_circle" className="text-blue-600 text-xl" />
                  <span>Watch 2-Min Overview</span>
                </button>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Icon name="verified" className="text-blue-600 text-base" />
                  Enterprise Ready
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="security" className="text-blue-600 text-base" />
                  Zero-Trust Mesh
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="speed" className="text-blue-600 text-base" />
                  Adaptive Runtime
                </span>
              </div>
            </div>

            {/* RIGHT: 3D ecosystem */}
            <div className="lg:col-span-7 xl:col-span-7 relative w-full flex items-center justify-center py-4 lg:py-0 perspective-container">
              <div
                id="ecosystem-stage"
                ref={stageRef}
                className="scene-3d relative w-full max-w-[560px] sm:max-w-[600px] xl:max-w-[720px] 2xl:max-w-[760px] h-[480px] sm:h-[520px] xl:h-[640px] 2xl:h-[680px] flex items-center justify-center select-none"
                style={
                  {
                    "--mouse-x": 0,
                    "--mouse-y": 0,
                    transform:
                      "rotateX(calc(var(--mouse-y, 0) * 10deg)) rotateY(calc(var(--mouse-x, 0) * 12deg))",
                  } as React.CSSProperties
                }
              >
                {/* CSS ecosystem stage (fallback) + progressive 3D enhancement */}
                <EcosystemScene />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview dialog */}
      <dialog
        ref={dialogRef}
        aria-label="Focus Owl Tech Executive Brief"
        className="backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm rounded-2xl bg-white text-slate-900 p-6 max-w-2xl w-[calc(100%-2rem)] border border-slate-200 shadow-2xl m-auto"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDialog();
        }}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Icon name="play_circle" className="text-blue-600" />
            <span className="font-headline text-base font-bold">
              Focus Owl Tech • Executive Brief
            </span>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close dialog"
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
          >
            <Icon name="close" className="text-xl" />
          </button>
        </div>
        <div className="py-4 space-y-4">
          <div className="relative w-full h-72 rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element -- local asset parity with export */}
            <img
              src="/images/home-dialog-cinematic.jpg"
              alt="Cinematic preview of algorithmic node connections and Focus Owl Tech telemetry data flows"
              className="w-full h-full object-cover opacity-80"
            />
            <button
              type="button"
              aria-label="Play overview"
              className="absolute w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
              onClick={closeDialog}
            >
              <Icon name="play_arrow" className="text-3xl" />
            </button>
          </div>
          <p className="text-sm text-slate-600">
            Discover how the convergence of Focus Owl Tech&apos;s autonomic runtime
            and Day2Do&apos;s marketing engine drives sustainable operational
            velocity for enterprise teams.
          </p>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={closeDialog}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Dismiss
          </button>
          <Link
            href={routes.contact}
            onClick={closeDialog}
            className="px-5 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-sm"
          >
            Schedule Live Call
          </Link>
        </div>
      </dialog>
    </>
  );
}

HomeHero.displayName = "HomeHero";
