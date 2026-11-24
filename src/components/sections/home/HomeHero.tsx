"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";
import { Icon } from "@/components/ui";

interface EcosystemNode {
  key: string;
  positionClass: string;
  animationClass: string;
  animationDelay: string;
  accentBorder: string;
  iconBox: string;
  icon: string;
  iconText: string;
  label: string;
  badge: string;
  badgeClass: string;
  title: string;
  description: string;
  metricLabel: string;
  metric: string;
  metricClass: string;
}

const nodes: EcosystemNode[] = [
  {
    key: "ai",
    positionClass: "top-2 left-2 sm:left-4",
    animationClass: "animate-float-slow",
    animationDelay: "",
    accentBorder: "hover:border-blue-300",
    iconBox: "bg-blue-50 border-blue-200/70 text-blue-600",
    icon: "smart_toy",
    iconText: "text-blue-600",
    label: "AI",
    badge: "Adaptive",
    badgeClass: "text-blue-700 bg-blue-50 border-blue-100",
    title: "Adaptive AI Agents",
    description: "Dynamic decision heuristics with real-time feedback loops.",
    metricLabel: "Inference",
    metric: "Low latency",
    metricClass: "text-blue-600",
  },
  {
    key: "saas",
    positionClass: "top-2 right-2 sm:right-4",
    animationClass: "animate-float-med",
    animationDelay: "0.8s",
    accentBorder: "hover:border-indigo-300",
    iconBox: "bg-indigo-50 border-indigo-200/70 text-indigo-600",
    icon: "hub",
    iconText: "text-indigo-600",
    label: "SaaS",
    badge: "Day2Do",
    badgeClass: "text-indigo-700 bg-indigo-50 border-indigo-100",
    title: "Omni Sync Platform",
    description: "Unified cross-channel operating matrix for marketing ops.",
    metricLabel: "Throughput",
    metric: "High volume",
    metricClass: "text-indigo-600",
  },
  {
    key: "cloud",
    positionClass: "bottom-2 left-2 sm:left-4",
    animationClass: "animate-float-fast",
    animationDelay: "1.4s",
    accentBorder: "hover:border-sky-300",
    iconBox: "bg-sky-50 border-sky-200/70 text-sky-600",
    icon: "cloud_done",
    iconText: "text-sky-600",
    label: "Cloud",
    badge: "Hybrid",
    badgeClass: "text-sky-700 bg-sky-50 border-sky-100",
    title: "Multi-Cloud Fabric",
    description: "Decentralized query mesh with zero replication delay.",
    metricLabel: "Availability",
    metric: "Multi-region HA",
    metricClass: "text-slate-800",
  },
  {
    key: "automation",
    positionClass: "bottom-2 right-2 sm:right-4",
    animationClass: "animate-float-slow",
    animationDelay: "2.1s",
    accentBorder: "hover:border-emerald-300",
    iconBox: "bg-emerald-50 border-emerald-200/70 text-emerald-600",
    icon: "bolt",
    iconText: "text-emerald-600",
    label: "Automation",
    badge: "Zero-Lag",
    badgeClass: "text-emerald-700 bg-emerald-50 border-emerald-100",
    title: "Event Pipelines",
    description: "Autonomous runtime workflows mitigating bottlenecks instantly.",
    metricLabel: "Compliance",
    metric: "Policy checks",
    metricClass: "text-emerald-600",
  },
];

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
                <div
                  className="absolute w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-blue-400/20 via-indigo-300/20 to-sky-200/10 blur-[70px] pointer-events-none -z-10"
                  aria-hidden="true"
                />
                <div
                  className="absolute w-52 h-52 rounded-full border border-blue-300/40 pointer-events-none animate-pulse-ring"
                  aria-hidden="true"
                />
                <div
                  className="absolute w-72 h-72 rounded-full border border-indigo-200/30 pointer-events-none animate-pulse-ring"
                  style={{ animationDelay: "1.8s" }}
                  aria-hidden="true"
                />

                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none z-0"
                  fill="none"
                  viewBox="0 0 620 550"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="streamBlue" x1="0%" x2="100%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="#1E60F2" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.3" />
                    </linearGradient>
                    <linearGradient id="streamIndigo" x1="100%" x2="0%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="#6366F1" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#1E60F2" stopOpacity="0.25" />
                    </linearGradient>
                    <linearGradient id="streamSky" x1="0%" x2="100%" y1="100%" y2="0%">
                      <stop offset="0%" stopColor="#0284C7" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#6366F1" stopOpacity="0.25" />
                    </linearGradient>
                    <linearGradient id="streamEmerald" x1="100%" x2="0%" y1="100%" y2="0%">
                      <stop offset="0%" stopColor="#059669" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#1E60F2" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>
                  <path d="M 140 100 Q 210 180, 310 275" stroke="#E2E8F0" strokeWidth="1.2" />
                  <path d="M 480 95 Q 400 175, 310 275" stroke="#E2E8F0" strokeWidth="1.2" />
                  <path d="M 140 445 Q 215 370, 310 275" stroke="#E2E8F0" strokeWidth="1.2" />
                  <path d="M 475 440 Q 400 370, 310 275" stroke="#E2E8F0" strokeWidth="1.2" />
                  <path
                    className="stream-line"
                    d="M 140 100 Q 210 180, 310 275"
                    stroke="url(#streamBlue)"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                  <path
                    className="stream-line-rev"
                    d="M 480 95 Q 400 175, 310 275"
                    stroke="url(#streamIndigo)"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                  <path
                    className="stream-line"
                    d="M 140 445 Q 215 370, 310 275"
                    stroke="url(#streamSky)"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                  <path
                    className="stream-line-rev"
                    d="M 475 440 Q 400 370, 310 275"
                    stroke="url(#streamEmerald)"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>

                {/* Core */}
                <div className="relative z-30 flex flex-col items-center">
                  <div className="relative w-48 sm:w-52 xl:w-56 p-4 rounded-3xl bg-white/95 backdrop-blur-xl border-2 border-blue-400/50 shadow-[0_12px_40px_rgba(30,96,242,0.18)] animate-core-breathe text-center transition-all hover:scale-105">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-blue-600 text-white rounded-full text-[10px] font-bold tracking-wider font-headline uppercase shadow-sm">
                      Neural Core
                    </div>
                    <div className="flex items-center justify-center gap-1.5 mt-2 mb-1.5">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
                      </span>
                      <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider font-headline">
                        Live Autonomous
                      </span>
                    </div>
                    <div className="w-12 h-12 mx-auto my-1.5 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-500 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
                      <Icon name="neurology" className="text-2xl" />
                    </div>
                    <h3 className="font-headline text-sm font-extrabold text-slate-900 tracking-tight">
                      Enterprise Core Engine
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      Autonomous multi-agent algorithmic runtime
                    </p>
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-600 px-1">
                      <span className="text-slate-400 font-sans">Heartbeat</span>
                      <span className="font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                        Live sync
                      </span>
                    </div>
                  </div>
                </div>

                {nodes.map((node) => (
                  <div
                    key={node.key}
                    className={cn(
                      "absolute z-20",
                      node.positionClass,
                      node.animationClass,
                    )}
                    style={node.animationDelay ? { animationDelay: node.animationDelay } : undefined}
                  >
                    <div
                      className={cn(
                        "w-56 sm:w-60 xl:w-64 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-lg transition-all group",
                        node.accentBorder,
                      )}
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "w-6 h-6 rounded-lg border flex items-center justify-center",
                              node.iconBox,
                            )}
                          >
                            <Icon name={node.icon} className={cn("text-sm font-bold", node.iconText)} />
                          </div>
                          <span className="font-headline text-xs font-bold text-slate-900 tracking-wider uppercase">
                            {node.label}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
                            node.badgeClass,
                          )}
                        >
                          {node.badge}
                        </span>
                      </div>
                      <div className="pt-2">
                        <div className="font-headline text-xs font-bold text-slate-900">
                          {node.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                          {node.description}
                        </div>
                      </div>
                      <div className="mt-2.5 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400 text-[10px]">{node.metricLabel}</span>
                        <span
                          className={cn(
                            "font-mono text-[11px] font-semibold",
                            node.metricClass,
                          )}
                        >
                          {node.metric}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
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
