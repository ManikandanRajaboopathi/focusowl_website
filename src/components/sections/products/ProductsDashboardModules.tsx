"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface DashboardModule {
  id: string;
  icon: string;
  title: string;
  description: string;
  footer: string;
}

const modules: DashboardModule[] = [
  {
    id: "module-1",
    icon: "calendar_month",
    title: "1. Marketing Calendar",
    description:
      "Multi-channel timeline view with cross-campaign milestones, channel-specific filters, and interactive drag-and-drop scheduling across global markets.",
    footer: "Dynamic Grid View",
  },
  {
    id: "module-2",
    icon: "palette",
    title: "2. Campaign Studio",
    description:
      "Multi-variant content editor and asset builder. Draft copy, attach brand kit design tokens, and review high-fidelity localized media variations in one unified view.",
    footer: "Multi-variant Canvas",
  },
  {
    id: "module-3",
    icon: "group_work",
    title: "3. Team Collaboration",
    description:
      "Real-time threaded reviews, contextual @mentions directly on campaign assets, and live workspace activity tracking to keep creative teams aligned.",
    footer: "Threaded Feedback",
  },
  {
    id: "module-4",
    icon: "verified",
    title: "4. Approval Workflows",
    description:
      "Multi-tier compliance gates, legal &amp; brand safety checklists, and complete executive sign-off audit trails before any message goes out.",
    footer: "Sign-Off Gateways",
  },
  {
    id: "module-5",
    icon: "schedule",
    title: "5. Social Media Scheduling",
    description:
      "Predictive queue dispatching and multi-network auto-publishing pacing tailored to audience peak engagement cycles with retry failover systems.",
    footer: "Omni-Network Queue",
  },
  {
    id: "module-6",
    icon: "monitoring",
    title: "6. Marketing Analytics",
    description:
      "Campaign ROI attribution, velocity tracking, content fatigue monitors, and live conversion health scoring across every paid and organic touchpoint.",
    footer: "Attribution Matrix",
  },
];

/**
 * Dashboard feature modules (export §2, `toggleModule` script).
 * Clicking a module card highlights it (active state) — interactive highlight toggle.
 */
export function ProductsDashboardModules() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section className="w-full py-20 bg-surface-dark-base text-on-primary overflow-hidden">
      <div className="relative max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            const isActive = activeId === module.id;
            return (
              <div
                key={module.id}
                className={cn(
                  "p-6 rounded-2xl bg-surface-dark-elevated/50 transition-all cursor-pointer group shadow-lg",
                  isActive &&
                    "bg-surface-dark-elevated/90 shadow-[0_12px_30px_rgba(30,96,242,0.25)]",
                )}
                id={module.id}
                onClick={() => setActiveId((current) => (current === module.id ? null : module.id))}
              >
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 text-primary-fixed-dim flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">{module.icon}</span>
                </div>
                <h4 className="font-headline-md text-headline-sm text-white mb-2 group-hover:text-primary-fixed-dim transition-colors">
                  {module.title}
                </h4>
                <p className="font-body-sm text-body-sm text-slate-300 leading-relaxed">
                  {module.description}
                </p>
                <div className="mt-4 pt-3 flex items-center justify-between text-xs text-slate-400">
                  <span>{module.footer}</span>
                  <span className="material-symbols-outlined text-sm text-primary-container">arrow_forward</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

ProductsDashboardModules.displayName = "ProductsDashboardModules";
