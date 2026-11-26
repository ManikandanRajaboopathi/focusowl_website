"use client";

import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui";

/**
 * CSS-based ecosystem stage (extracted verbatim from the approved Home hero,
 * Phase 4.1). This is the progressive-enhancement fallback: it renders in the
 * initial HTML, stays visible while the Three.js scene loads, and remains the
 * permanent presentation for mobile, reduced-motion, WebGL-unavailable and
 * failure states (Phase 5.5.1 — static fallback on mobile).
 *
 * When `sceneActive` is true, the DOM core card and the 2D pulse rings fade
 * out (they are replaced by the 3D brand-geometry prototype) while all other
 * content — glow backdrop, stream connectors, and the four ecosystem node
 * cards with their labels — stays visible. The core card remains in the DOM
 * so its content stays available to assistive technology.
 */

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

interface SceneFallbackProps {
  /** True once the 3D scene has painted its first frame. */
  sceneActive?: boolean;
}

export function SceneFallback({ sceneActive = false }: SceneFallbackProps) {
  return (
    <>
      <div
        className="absolute w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-blue-400/20 via-indigo-300/20 to-sky-200/10 blur-[70px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className={cn(
          "absolute w-52 h-52 rounded-full border border-blue-300/40 pointer-events-none animate-pulse-ring transition-opacity duration-500",
          sceneActive && "opacity-0",
        )}
        aria-hidden="true"
      />
      <div
        className={cn(
          "absolute w-72 h-72 rounded-full border border-indigo-200/30 pointer-events-none animate-pulse-ring transition-opacity duration-500",
          sceneActive && "opacity-0",
        )}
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

      {/* Core — fades out when the 3D brand-geometry prototype is active */}
      <div
        data-core-card
        className={cn(
          "relative z-30 flex flex-col items-center transition-opacity duration-500",
          sceneActive && "opacity-0 pointer-events-none",
        )}
      >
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
    </>
  );
}
