"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Container, Icon } from "@/components/ui";

interface WorkspaceNavItem {
  key: string;
  label: string;
  icon: string;
  badge?: string;
}

interface WorkspaceTask {
  id: string;
  dot: string;
  title: string;
  channels: string[];
  when: string;
  owner: string;
  status: string;
  statusIcon: string;
}

const navItems: WorkspaceNavItem[] = [
  { key: "calendar", label: "Calendar", icon: "calendar_month" },
  { key: "studio", label: "Content Studio", icon: "palette" },
  { key: "approvals", label: "Approvals", icon: "fact_check", badge: "Pending" },
  { key: "channels", label: "Channels", icon: "hub" },
  { key: "insights", label: "Insights", icon: "insights" },
];

const tasks: WorkspaceTask[] = [
  {
    id: "task-1",
    dot: "bg-emerald-500",
    title: "Keynote Livestream Launch",
    channels: ["YouTube", "LinkedIn", "X Corp"],
    when: "Today, 14:00 EST",
    owner: "Lead: Marcus P.",
    status: "Ready for Dispatch",
    statusIcon: "done_all",
  },
  {
    id: "task-2",
    dot: "bg-amber-500",
    title: "Customer Story Video Rollout: Global Fintech",
    channels: ["Blog Engine", "LinkedIn"],
    when: "Tomorrow, 09:30 EST",
    owner: "Elena Rostova",
    status: "Legal Sign-off Pending",
    statusIcon: "hourglass_top",
  },
  {
    id: "task-3",
    dot: "bg-primary",
    title: "Omnichannel Social Dispatch: Product Updates",
    channels: ["LinkedIn", "X Corp"],
    when: "Thursday, 11:00 EST",
    owner: "Sarah Lin",
    status: "Queued & Verified",
    statusIcon: "schedule_send",
  },
];

const filterOptions = ["Day", "Week", "Quarter"] as const;

/**
 * Day2Do calm dashboard preview (export code.html §2).
 * Refinements (Phase 4.6 Day2Do visual review): dashboard constrained to the
 * approved Family A 1280px container (outer section stays full-bleed),
 * responsive spacing/radius/shadow added, "Illustrative Product Preview"
 * label visible at all widths. Interactive: left micro-navigation highlights
 * the active tab; filter pills toggle Week/Day/Quarter with a matching
 * illustrative sample caption (aria-live). Sample data — not live activity.
 */
export function Day2DoDashboardPreview() {
  const [activeNav, setActiveNav] = useState("calendar");
  const [activeFilter, setActiveFilter] = useState<(typeof filterOptions)[number]>("Week");

  return (
    <section className="w-full bg-surface">
      {/* Family A: dashboard constrained to the approved 1280px container; outer section stays full-bleed */}
      <Container className="py-space-xl">
        <div className="rounded-2xl bg-surface-pure shadow-xl overflow-hidden sm:rounded-3xl">
        {/* Top Desktop App Shell Bar */}
        <div className="bg-surface-canvas px-space-md py-3 flex flex-wrap items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" />
              <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" />
              <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" />
            </div>
            <span className="text-outline-variant font-light px-1">|</span>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-primary-container text-on-primary flex items-center justify-center text-[11px] font-bold">D</span>
              <span className="font-label-md text-label-md font-semibold text-text-primary-dark">Day2Do Workspace</span>
            </div>
              {/* Illustrative Product Preview — dashboard is a static sample, not live production */}
              <span className="inline-flex items-center gap-1 ml-2 text-[11px] font-bold uppercase tracking-widest text-slate-400/80">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-slate-400/50" />
                Illustrative Product Preview
              </span>
          </div>
          {/* Central Search Pill */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-pure text-text-secondary-dark font-body-sm text-body-sm w-72 shadow-sm">
            <Icon name="search" className="text-[16px] text-outline" />
            <span className="truncate">Search campaigns, assets, pipelines...</span>
          </div>
          {/* Active Members & Sync Status */}
          <div className="flex items-center gap-space-sm">
            <div className="flex -space-x-1.5 items-center">
              {(["ER", "SL", "MK"] as const).map((initials, i) => (
                <span key={initials} className={cn("w-6 h-6 rounded-full text-white text-[10px] flex items-center justify-center font-bold", i === 0 ? "bg-indigo-500" : i === 1 ? "bg-amber-500" : "bg-teal-500")}>
                  {initials}
                </span>
              ))}
              <span className="w-6 h-6 rounded-full bg-surface-container-high text-primary text-[10px] flex items-center justify-center font-semibold">+4</span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-medium">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-primary" />
              Sync • Focus Owl Engine
            </span>
          </div>
        </div>

        {/* Main Interactive Mockup Body: 3-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] sm:min-h-[460px]">
          {/* Left Micro-Navigation (2 Cols) */}
          <aside className="lg:col-span-2 bg-surface-canvas p-space-sm flex flex-col gap-1">
            <div className="px-2 py-1.5 text-[11px] font-bold text-text-secondary-dark uppercase tracking-wider">Workspace</div>
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveNav(item.key)}
                aria-pressed={activeNav === item.key}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors",
                  activeNav === item.key
                    ? "bg-primary-container text-on-primary shadow-sm"
                    : "hover:bg-surface-container text-text-primary-dark",
                )}
              >
                <span className="flex items-center gap-2">
                  <Icon name={item.icon} className="text-[18px]" />
                  <span className="font-label-md text-label-md font-medium">{item.label}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  {item.badge ? <span className="rounded-full bg-amber-500/10 text-amber-700 text-[10px] font-bold px-1.5">{item.badge}</span> : null}
                  <Icon name="chevron_right" className="text-[14px]" />
                </span>
              </button>
            ))}
            <div className="mt-auto p-space-xs rounded-lg bg-surface-pure shadow-sm flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-text-secondary-dark font-medium">Memory Cache</span>
              </div>
              <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: "24%" }} />
              </div>
            </div>
          </aside>

          {/* Center Timeline & Task Execution Matrix (7 Cols) */}
          <main className="lg:col-span-7 p-space-md flex flex-col gap-space-md bg-surface-pure">
            {/* Controls Filter Row */}
            <div className="flex flex-wrap items-center justify-between gap-space-xs">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-text-primary-dark">Active Campaign Pipeline</h2>
                <p className="font-body-sm text-body-sm text-text-secondary-dark">Unified view across scheduled digital touchpoints</p>
                {/* Filter caption — illustrative sample content reflects the active filter */}
                <p className="font-label-sm text-label-sm text-slate-400 mt-1" aria-live="polite">
                  Showing the {activeFilter} sample — illustrative data, not live activity
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={activeFilter === option}
                    className={cn("px-2.5 py-1 rounded font-label-sm text-label-sm font-medium", activeFilter === option ? "bg-primary-container text-on-primary shadow-sm" : "bg-surface-canvas text-text-secondary-dark cursor-pointer hover:bg-surface-container")}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Execution Cards */}
            <div className="flex flex-col gap-space-sm">
              {tasks.map((task) => (
                <div key={task.id} className="p-space-sm rounded-xl bg-surface-canvas hover:bg-surface-container-low transition-all shadow-sm flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span aria-hidden="true" className={cn("w-2.5 h-2.5 rounded-full", task.dot)} />
                      <span className="font-headline-sm text-[16px] text-text-primary-dark font-semibold">{task.title}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {task.channels.map((channel) => (
                        <span key={channel} className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-200 text-slate-800">{channel}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-body-sm text-text-secondary-dark pt-1">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-[13px]">
                        <Icon name="schedule" className="text-[16px]" />
                        {task.when}
                      </span>
                      <span className="flex items-center gap-1 text-[13px]">
                        <Icon name="person" className="text-[16px]" />
                        {task.owner}
                      </span>
                    </div>
                    <span className={cn("inline-flex items-center gap-1 text-[12px] font-semibold px-2 py-0.5 rounded", task.statusIcon === "done_all" ? "text-emerald-700 bg-emerald-50" : task.statusIcon === "hourglass_top" ? "text-amber-700 bg-amber-50" : "text-primary bg-primary/10")}>
                      <Icon name={task.statusIcon} className="text-[14px]" />
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </main>

          {/* Right Rail: Today's Execution Focus (3 Cols) */}
          <aside className="lg:col-span-3 bg-surface-canvas p-space-md flex flex-col gap-space-md">
            <div>
              <h3 className="font-headline-sm text-[16px] text-text-primary-dark font-semibold">Today&apos;s Execution Focus</h3>
              <p className="font-body-sm text-body-sm text-text-secondary-dark">Gate status</p>
            </div>

            {/* Sign-off Checklists */}
            <div className="flex flex-col gap-space-xs">
              <div className="p-space-xs rounded-lg bg-surface-pure shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name="verified" className="text-emerald-600 text-[18px]" />
                  <span className="font-body-sm text-body-sm text-on-surface font-medium">Brand QA Verified</span>
                </div>
              </div>
              <div className="p-space-xs rounded-lg bg-surface-pure shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name="gavel" className="text-emerald-600 text-[18px]" />
                  <span className="font-body-sm text-body-sm text-on-surface font-medium">Legal Approved</span>
                </div>
              </div>
              <div className="p-space-xs rounded-lg bg-surface-pure shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name="policy" className="text-amber-600 text-[18px]" />
                  <span className="font-body-sm text-body-sm text-on-surface font-medium">Regional Compliance</span>
                </div>
                <span className="font-label-eyebrow text-amber-600 font-bold">In Review</span>
              </div>
            </div>

            {/* Velocity Meter Container */}
            <div className="p-space-sm rounded-xl bg-surface-pure shadow-sm flex flex-col gap-2 mt-auto">
              <div className="flex items-center justify-between">
                <span className="font-label-eyebrow text-label-eyebrow uppercase text-text-secondary-dark">Campaign Velocity</span>
              </div>
              <div className="flex items-end gap-1 h-14 w-full pt-2">
                <div className="w-1/6 bg-surface-container rounded-t h-4" />
                <div className="w-1/6 bg-surface-container rounded-t h-7" />
                <div className="w-1/6 bg-surface-container rounded-t h-6" />
                <div className="w-1/6 bg-primary-fixed-dim rounded-t h-10" />
                <div className="w-1/6 bg-primary-container rounded-t h-12" />
                <div className="w-1/6 bg-primary rounded-t h-14" />
              </div>
              <p className="font-label-sm text-label-sm text-text-secondary-dark text-center">Consistent daily release throughput</p>
            </div>
          </aside>
        </div>
      </div>
      </Container>
    </section>
  );
}

Day2DoDashboardPreview.displayName = "Day2DoDashboardPreview";
