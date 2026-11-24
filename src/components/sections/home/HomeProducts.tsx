"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";
import { Icon } from "@/components/ui";

type TabKey =
  | "tab-calendar"
  | "tab-studio"
  | "tab-approvals"
  | "tab-social"
  | "tab-analytics";

const tabs: { key: TabKey; label: string }[] = [
  { key: "tab-calendar", label: "Calendar" },
  { key: "tab-studio", label: "Studio" },
  { key: "tab-approvals", label: "Approvals" },
  { key: "tab-social", label: "Social" },
  { key: "tab-analytics", label: "Analytics" },
];

interface StoryCard {
  key: TabKey;
  num: string;
  title: string;
  tag: string;
  tagClass: string;
  numActive: string;
  numIdle: string;
  description: string;
  footerLabel: string;
  footerAction: string;
}

const storyCards: StoryCard[] = [
  {
    key: "tab-calendar",
    num: "01",
    title: "Marketing Calendar",
    tag: "Omni-Roadmap",
    tagClass: "text-blue-400 bg-blue-950/60 border-blue-800/40",
    numActive: "bg-blue-600/20 text-blue-400 border-blue-500/30",
    numIdle: "bg-slate-800 text-slate-300 border-slate-700",
    description:
      "Unified omni-channel roadmap aligning campaigns, product launches, and channel timelines in real-time with zero sync delay.",
    footerLabel: "Visual Cadence",
    footerAction: "Active View",
  },
  {
    key: "tab-studio",
    num: "02",
    title: "Campaign Studio",
    tag: "Autonomous Gen",
    tagClass: "text-indigo-400 bg-indigo-950/60 border-indigo-800/40",
    numActive: "bg-blue-600/20 text-blue-400 border-blue-500/30",
    numIdle: "bg-slate-800 text-slate-300 border-slate-700",
    description:
      "Autonomous multi-variant asset generation, copy variance scoring, and audience resonance modeling calibrated by live conversion feedback.",
    footerLabel: "Variance Scoring",
    footerAction: "View Studio",
  },
  {
    key: "tab-approvals",
    num: "03",
    title: "Team Approvals",
    tag: "Audit Guard",
    tagClass: "text-emerald-400 bg-emerald-950/60 border-emerald-800/40",
    numActive: "bg-blue-600/20 text-blue-400 border-blue-500/30",
    numIdle: "bg-slate-800 text-slate-300 border-slate-700",
    description:
      "Structured multi-tier sign-off workflows with immutable audit tracking and automated compliance checks before any asset deploys.",
    footerLabel: "Governance Mesh",
    footerAction: "View Approvals",
  },
  {
    key: "tab-social",
    num: "04",
    title: "Social Scheduling",
    tag: "Predictive Pacing",
    tagClass: "text-sky-400 bg-sky-950/60 border-sky-800/40",
    numActive: "bg-blue-600/20 text-blue-400 border-blue-500/30",
    numIdle: "bg-slate-800 text-slate-300 border-slate-700",
    description:
      "Intelligent multi-network publishing queue with predictive pacing and engagement timing optimized per geographic audience cluster.",
    footerLabel: "Network Matrix",
    footerAction: "View Queue",
  },
  {
    key: "tab-analytics",
    num: "05",
    title: "Analytics & Attribution",
    tag: "Closed-Loop",
    tagClass: "text-purple-400 bg-purple-950/60 border-purple-800/40",
    numActive: "bg-blue-600/20 text-blue-400 border-blue-500/30",
    numIdle: "bg-slate-800 text-slate-300 border-slate-700",
    description:
      "Real-time pipeline attribution connecting creative iterations directly to pipeline conversion and enterprise revenue velocity.",
    footerLabel: "Telemetry Lake",
    footerAction: "View Telemetry",
  },
];

function CalendarView() {
  const days = [
    { d: "14", event: "Search Ads v4", eventClass: "bg-blue-600/30 border-blue-500/50 text-blue-200" },
    { d: "15", event: "Keynote Email", eventClass: "bg-indigo-600/30 border-indigo-500/50 text-indigo-200" },
    {
      d: "16 (Today)",
      event: "Product Drop",
      eventClass: "bg-emerald-600/30 border-emerald-500/50 text-emerald-200",
      today: true,
    },
    { d: "17", event: "LinkedIn Pulse", eventClass: "bg-sky-600/30 border-sky-500/50 text-sky-200" },
    { d: "18", event: "ROI Review", eventClass: "bg-slate-800 border-slate-700 text-slate-300" },
  ];
  return (
    <div className="dash-view space-y-4">
      <div className="flex items-center justify-between text-[13px]">
        <div className="flex items-center gap-2">
          <Icon name="calendar_month" className="text-blue-400 text-base" />
          <span className="font-bold text-white">Q3 Multi-Channel Launch Sprint</span>
          <span className="bg-blue-950 text-blue-300 border border-blue-800/60 text-[11px] px-2 py-0.5 rounded font-mono">
            Sync: 100%
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[12px]">
          <span>Filter:</span>
          <span className="text-white font-semibold">All Enterprise Channels</span>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2 text-center text-[12px] font-mono text-slate-400 pb-1 border-b border-slate-800/60">
        <div>MON</div>
        <div>TUE</div>
        <div>WED</div>
        <div>THU</div>
        <div>FRI</div>
      </div>
      <div className="grid grid-cols-5 gap-2 text-[11px]">
        {days.map((day) => (
          <div
            key={day.d}
            className={cn(
              "h-20 bg-slate-900/80 border rounded-lg p-1.5 flex flex-col justify-between",
              day.today ? "border-blue-500/40 ring-1 ring-blue-500/30" : "border-slate-800",
            )}
          >
            <span
              className={cn(
                "font-mono",
                day.today ? "text-blue-400 font-bold" : "text-slate-500",
              )}
            >
              {day.d}
            </span>
            <div className={cn("border p-1 rounded font-medium truncate", day.eventClass)}>
              {day.event}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-[#111A30] border border-slate-800 p-3 rounded-xl flex items-center justify-between text-[13px]">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" aria-hidden="true" />
          <span className="font-medium text-slate-200">
            Active Campaign: Day2Do Enterprise Launch Sequence
          </span>
        </div>
        <span className="font-mono text-emerald-400 font-bold text-[12px]">
          8 Channels Harmonized
        </span>
      </div>
    </div>
  );
}

function StudioView() {
  return (
    <div className="dash-view space-y-4">
      <div className="flex items-center justify-between text-[13px]">
        <div className="flex items-center gap-2">
          <Icon name="auto_awesome" className="text-indigo-400 text-base" />
          <span className="font-bold text-white">Autonomous Creative Synthesis</span>
        </div>
        <span className="text-[12px] font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800/60">
          Scoring Engine v4.2
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-[#111A30] border border-indigo-500/40 p-3 rounded-xl space-y-2">
          <div className="flex justify-between items-center text-[11px] font-mono text-slate-400">
            <span>VARIATION A // DIRECT ENTERPRISE</span>
            <span className="text-emerald-400 font-bold">96% Resonance</span>
          </div>
          <div className="text-[13px] text-white font-medium bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
            &quot;Cut operational marketing lag from weeks to 4 hours with
            autonomous multi-channel pipelines.&quot;
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="bg-indigo-950 text-indigo-300 px-1.5 py-0.5 rounded">
              CTA: Request Demo
            </span>
            <span>Audience: VP Marketing</span>
          </div>
        </div>
        <div className="bg-[#111A30] border border-slate-800 p-3 rounded-xl space-y-2">
          <div className="flex justify-between items-center text-[11px] font-mono text-slate-400">
            <span>VARIATION B // SPEED &amp; TECH</span>
            <span className="text-sky-400 font-bold">89% Resonance</span>
          </div>
          <div className="text-[13px] text-white font-medium bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
            &quot;Empower your engineering and growth pods with zero-code
            automated campaign delivery.&quot;
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="bg-sky-950 text-sky-300 px-1.5 py-0.5 rounded">
              CTA: Explore Specs
            </span>
            <span>Audience: Growth Eng</span>
          </div>
        </div>
      </div>
      <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center justify-between text-[13px]">
        <span className="text-slate-300">
          Live AI Variance Synthesis: 48 localized sub-assets rendered
        </span>
        <span className="font-mono text-emerald-400 text-[12px] font-bold">
          Ready for Sign-Off
        </span>
      </div>
    </div>
  );
}

function ApprovalsView() {
  return (
    <div className="dash-view space-y-3">
      <div className="flex items-center justify-between text-[13px] pb-1">
        <div className="flex items-center gap-2">
          <Icon name="rule" className="text-emerald-400 text-base" />
          <span className="font-bold text-white">Multi-Tier Sign-Off Queue</span>
        </div>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800/60">
          Audit Mesh
        </span>
      </div>
      <div className="space-y-2 text-[13px]">
        <div className="p-3 bg-[#111A30] border border-slate-800 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Icon name="verified" className="text-sm" />
            </div>
            <div>
              <div className="font-semibold text-white">
                Brand Safety &amp; Legal Compliance
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                Approved by Legal AI Guardrail
              </div>
            </div>
          </div>
          <span className="font-mono text-emerald-400 text-[12px] bg-emerald-950/80 px-2 py-1 rounded border border-emerald-800/50">
            PASSED
          </span>
        </div>
        <div className="p-3 bg-[#111A30] border border-blue-500/40 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <Icon name="person" className="text-sm" />
            </div>
            <div>
              <div className="font-semibold text-white">
                VP Digital Marketing Sign-Off
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                Reviewing EMEA Localization Matrix
              </div>
            </div>
          </div>
          <span className="font-mono text-amber-400 text-[12px] bg-amber-950/80 px-2 py-1 rounded border border-amber-800/50">
            PENDING SIGN-OFF
          </span>
        </div>
        <div className="p-3 bg-[#111A30] border border-slate-800 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center font-bold">
              <Icon name="lock_clock" className="text-sm" />
            </div>
            <div>
              <div className="font-semibold text-slate-300">
                Automated Production Release
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                Auto-triggers upon secondary approval
              </div>
            </div>
          </div>
          <span className="font-mono text-slate-400 text-[12px]">QUEUED</span>
        </div>
      </div>
    </div>
  );
}

function SocialView() {
  const posts = [
    {
      network: "LINKEDIN",
      time: "09:15 EST",
      timeClass: "text-blue-400",
      title: "Enterprise Whitepaper Drop",
      note: "Optimized for CTO Reach",
    },
    {
      network: "X / TWITTER",
      time: "11:30 EST",
      timeClass: "text-sky-400",
      title: "Changelog v4.8 Thread",
      note: "Real-Time Developer Sync",
    },
    {
      network: "YOUTUBE INTEL",
      time: "14:00 EST",
      timeClass: "text-rose-400",
      title: "Platform Demo Breakdown",
      note: "4K Master Rendered",
    },
  ];
  return (
    <div className="dash-view space-y-3.5">
      <div className="flex items-center justify-between text-[13px] pb-1">
        <div className="flex items-center gap-2">
          <Icon name="schedule_send" className="text-sky-400 text-base" />
          <span className="font-bold text-white">
            Intelligent Multi-Network Publishing
          </span>
        </div>
        <span className="text-[11px] font-mono text-sky-400 bg-sky-950 px-2 py-0.5 rounded border border-sky-800/60">
          Predictive Pacing
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {posts.map((p) => (
          <div
            key={p.network}
            className="bg-[#111A30] border border-slate-800 p-3 rounded-xl space-y-1"
          >
            <div className="flex justify-between items-center text-[11px] text-slate-400 font-mono">
              <span>{p.network}</span>
              <span className={p.timeClass}>{p.time}</span>
            </div>
            <div className="text-[13px] font-semibold text-white">{p.title}</div>
            <div className="text-[11px] text-emerald-400 font-mono">{p.note}</div>
          </div>
        ))}
      </div>
      <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-[13px] flex items-center justify-between">
        <span className="text-slate-300">
          Pacing Heuristics: Dynamic load distribution across global regional
          endpoints.
        </span>
        <span className="text-blue-400 font-mono text-[12px] font-bold">
          Global pacing
        </span>
      </div>
    </div>
  );
}

function AnalyticsView() {
  return (
    <div className="dash-view space-y-4">
      <div className="flex items-center justify-between text-[13px]">
        <div className="flex items-center gap-2">
          <Icon name="analytics" className="text-purple-400 text-base" />
          <span className="font-bold text-white">
            Closed-Loop Conversion Attribution
          </span>
        </div>
        <span className="text-[11px] font-mono text-purple-400 bg-purple-950 px-2 py-0.5 rounded border border-purple-800/60">
          Live Telemetry
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#131E35] border border-slate-700/60 p-4 rounded-xl">
          <span className="text-[13px] text-slate-400 font-medium">
            Pipeline Velocity
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-headline text-2xl font-bold text-white">4.8x</span>
            <span className="text-[13px] font-bold text-emerald-400">Illustrative</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-500 h-full w-[88%] rounded-full" />
          </div>
        </div>
        <div className="bg-[#131E35] border border-slate-700/60 p-4 rounded-xl">
          <span className="text-[13px] text-slate-400 font-medium">
            Conversion Yield Trend
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-headline text-2xl font-bold text-sky-400">
              Rising
            </span>
            <Icon name="trending_up" className="text-sky-400 text-sm" />
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-sky-400 h-full w-[76%] rounded-full" />
          </div>
        </div>
      </div>
      <div className="bg-[#0E172B] border border-slate-800 p-3 rounded-xl flex items-center justify-between text-[13px]">
        <span className="text-slate-300">
          End-to-end attribution: Creative variance connected directly to
          downstream revenue.
        </span>
        <span className="font-mono text-emerald-400 font-bold text-[12px]">
          Real-time loop
        </span>
      </div>
    </div>
  );
}

export function HomeProducts() {
  const [activeTab, setActiveTab] = useState<TabKey>("tab-calendar");

  return (
    <section
      id="products-portfolio"
      className="w-full bg-[#090E1C] text-white pt-24 pb-20 relative overflow-hidden"
    >
      <div
        className="absolute -top-36 left-1/3 w-[650px] h-[500px] bg-blue-600/18 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-1/2 w-[520px] h-[520px] bg-indigo-600/15 rounded-full blur-[160px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -left-20 bottom-12 w-[480px] h-[480px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      {/* xl (1440) on desktop: justified for Day2Do dashboard width + readability */}
      <div className="max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin relative z-10 space-y-16">
        {/* Section header */}
        <div className="max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2.5 bg-blue-500/10 border border-blue-400/25 px-3.5 py-1 rounded-full">
            <span
              className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"
              aria-hidden="true"
            />
            <span className="text-xs font-bold text-blue-300 uppercase tracking-widest font-headline">
              PRODUCT PORTFOLIO // AUTONOMIC SUITE
            </span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
            Engineered for Enterprise Impact.{" "}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
              Powered by Focus Owl Core.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-body">
            Focus Owl Tech architects dedicated enterprise software solutions.
            Discover our active flagship platform and the emerging suite of
            business applications.
          </p>
        </div>

        {/* Day2Do storytelling */}
        <div className="bg-[#0B1329]/90 border border-slate-800/90 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          <div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
            aria-hidden="true"
          />

          {/* Challenge */}
          <div className="pb-10 border-b border-slate-800/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-2">
                <div className="inline-flex items-center gap-2 bg-rose-500/15 border border-rose-500/30 px-3 py-1 rounded-full">
                  <Icon name="warning" className="text-rose-400 text-xs" />
                  <span className="text-[11px] font-bold text-rose-300 uppercase tracking-wider font-headline">
                    THE PROBLEM: TOOL FRAGMENTATION
                  </span>
                </div>
                <h3 className="font-headline text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Great marketing needs more than scattered tools.
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Modern growth teams lose hundreds of hours reconciling
                  disconnected campaign dashboards, isolated asset silos, and
                  opaque approval loops. Instead of dynamic execution,
                  operational entropy slows velocity to a crawl.
                </p>
              </div>
            </div>
          </div>

          {/* Flagship header */}
          <div className="pt-10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800/60">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="w-56 sm:w-64 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-200 shrink-0">
                <Image
                  src="/images/day2do-logo.jpg"
                  alt="Day2Do — Marketing, Made Simple"
                  width={512}
                  height={341}
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/30 px-3 py-0.5 rounded-full">
                  <Icon name="verified" className="text-blue-400 text-xs" />
                  <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest font-headline">
                    FLAGSHIP PRODUCT // ACTIVE PLATFORM
                  </span>
                </div>
                <h4 className="font-headline text-xl sm:text-2xl font-bold text-white tracking-tight">
                  The Autonomous Multi-Channel Marketing Operating System
                </h4>
                <p className="text-xs text-slate-400 font-medium">
                  Architected on Focus Owl Core v4.8 • Enterprise Multi-Tenant
                  Ready
                </p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-2 bg-slate-900/90 border border-slate-700/70 px-4 py-2 rounded-xl text-xs text-slate-300 font-mono">
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                aria-hidden="true"
              />
              <span>PRODUCTION ENGINE // LIVE</span>
            </div>
          </div>

          {/* Story cards + dashboard */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div
              id="feature-card-list"
              className="lg:col-span-5 space-y-3.5 order-2 lg:order-1"
            >
              {storyCards.map((card) => {
                const isActive = activeTab === card.key;
                return (
                  <button
                    key={card.key}
                    type="button"
                    data-tab={card.key}
                    onClick={() => setActiveTab(card.key)}
                    aria-pressed={isActive}
                    className={cn(
                      "feature-card group w-full text-left cursor-pointer rounded-2xl p-4 sm:p-5 transition-all",
                      isActive
                        ? "bg-[#101935]/80 border-2 border-blue-500/80 shadow-lg"
                        : "bg-[#0D162D]/60 border border-slate-800 hover:bg-[#142044] hover:border-slate-700",
                    )}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center border",
                            isActive ? card.numActive : card.numIdle,
                          )}
                        >
                          {card.num}
                        </span>
                        <span className="font-headline text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                          {card.title}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "text-[10px] font-mono px-2 py-0.5 rounded border",
                          card.tagClass,
                        )}
                      >
                        {card.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                      {card.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span>{card.footerLabel}</span>
                      <span
                        className={cn(
                          "font-sans font-medium flex items-center gap-1",
                          isActive
                            ? "text-blue-400"
                            : "text-slate-400 group-hover:text-blue-400",
                        )}
                      >
                        {card.footerAction}
                        <Icon name="chevron_right" className="text-xs" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dashboard mockup — slightly wider col on xl; body text bumped one step for desktop readability */}
            <div className="lg:col-span-7 lg:sticky lg:top-28 order-1 lg:order-2">
              <div className="bg-[#0B1222] border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-sm font-bold font-headline text-slate-200 ml-2">
                      Day2Do Operating Console
                    </span>
                    <span className="text-[11px] font-mono text-blue-400 bg-blue-950 border border-blue-800/60 px-2 py-0.5 rounded">
                      v3.4-prod
                    </span>
                  </div>
                  <div
                    id="tab-nav"
                    role="tablist"
                    aria-label="Day2Do dashboard views"
                    className="flex flex-wrap items-center gap-1 text-xs font-medium bg-[#111A30] p-1 rounded-xl border border-slate-800"
                  >
                    {tabs.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab.key}
                        data-tab={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={cn(
                          "dash-tab-btn px-2.5 py-1 rounded-lg transition-all",
                          activeTab === tab.key
                            ? "bg-blue-600 text-white font-semibold shadow-sm"
                            : "text-slate-400 hover:text-white hover:bg-slate-800/60",
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 min-h-[400px]" role="tabpanel">
                  {activeTab === "tab-calendar" ? <CalendarView /> : null}
                  {activeTab === "tab-studio" ? <StudioView /> : null}
                  {activeTab === "tab-approvals" ? <ApprovalsView /> : null}
                  {activeTab === "tab-social" ? <SocialView /> : null}
                  {activeTab === "tab-analytics" ? <AnalyticsView /> : null}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full bg-emerald-400"
                      aria-hidden="true"
                    />
                    <span>Day2Do Autonomic Engine v3.4 Active</span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-500">
                    Enterprise Cluster 01
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Closing CTA */}
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h5 className="font-headline text-lg font-bold text-white tracking-tight">
                Ready to test Day2Do inside your marketing organization?
              </h5>
              <p className="text-xs sm:text-sm text-slate-400">
                Explore dedicated architectural specifications, workflow
                automations, and enterprise sandbox access.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                href={routes.day2do}
                className="relative group inline-flex items-center gap-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 px-7 py-3.5 rounded-xl shadow-[0_4px_20px_rgba(30,96,242,0.45)] hover:shadow-[0_6px_28px_rgba(30,96,242,0.65)] transition-all hover:-translate-y-0.5 overflow-hidden"
              >
                <span
                  className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out"
                  aria-hidden="true"
                />
                <span>Explore Day2Do</span>
                <Icon name="arrow_forward" className="text-base" />
              </Link>
              <span className="text-xs text-slate-400 font-mono">
                Dedicated Product Tour &amp; Suite Details
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

HomeProducts.displayName = "HomeProducts";
