import Image from "next/image";
import { routes } from "@/lib/site";

/**
 * Featured product showcase — Day2Do flagship (export focus_owl_tech_products_ecosystem/code.html §2).
 * Dark navy / rich showcase tier. Flagship positioning: primary visual emphasis.
 */
export function ProductsFlagshipDay2Do() {
  return (
    <section
      className="relative w-full py-20 md:py-28 bg-surface-dark-base text-on-primary overflow-hidden"
      id="featured-day2do"
    >
      {/* Atmospheric Luminous Spotlights & Tech Mesh */}
      <div aria-hidden="true" className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
      <div aria-hidden="true" className="absolute -top-40 right-1/4 w-[600px] h-[600px] bg-primary-container/15 rounded-full blur-[120px] pointer-events-none" />
      <div aria-hidden="true" className="absolute -bottom-40 left-10 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="relative max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin">
        {/* Section Eyebrow & Status Flag */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div className="flex flex-col items-start gap-2">
            <span className="text-[11px] font-headline uppercase font-bold tracking-widest text-primary-fixed-dim">
              FLAGSHIP PLATFORM // ACTIVE DEVELOPMENT
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 text-on-primary font-label-sm text-xs">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-primary-container animate-ping" />
                In Development
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-dark-elevated text-secondary-fixed-dim text-xs font-label-sm">
                Marketing Management &amp; Automation SaaS
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={routes.day2do}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md transition-all shadow-lg shadow-primary-container/40"
            >
              <span>Explore Day2Do</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
        </div>

        {/* Hero Identity & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Logo & Brand Focus */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="w-full max-w-[340px] p-6 rounded-2xl bg-surface-pure mb-6 shadow-2xl">
              <Image
                src="/images/day2do-logo.jpg"
                alt="Day2Do Official Flagship Logo"
                width={512}
                height={341}
                className="w-full h-auto object-contain"
              />
            </div>
            <h3 className="font-headline-lg text-headline-lg text-on-primary mb-3">Marketing, Made Simple.</h3>
            <p className="font-body-md text-body-md text-slate-300 leading-relaxed mb-6">
              Day2Do is an evolving marketing management platform that brings campaign planning, content calendars,
              team collaboration, approval workflows, social scheduling, and marketing insights into one connected workspace.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary-fixed-dim text-base">check_circle</span>
                <span>All-in-one suite</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary-fixed-dim text-base">check_circle</span>
                <span>Granular permission gates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary-fixed-dim text-base">check_circle</span>
                <span>Direct social endpoints</span>
              </div>
            </div>
          </div>

          {/* Realistic Day2Do Workspace Preview Showcase Mockup */}
          <div className="lg:col-span-7">
            <div className="w-full rounded-2xl bg-surface-dark-elevated shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Mockup Header Bar */}
              <div className="px-5 py-3.5 bg-surface-dark-base flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="h-4 w-[1px] bg-slate-700" />
                  <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" /> Day2Do Workspace
                  </span>
                </div>
              </div>
              {/* Illustrative Product Preview label — static sample data, not live production */}
              <div className="px-6 pt-4 pb-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400/80 font-mono">
                  Illustrative Product Preview
                </span>
              </div>
              {/* Workspace Body: Dynamic Live Campaign Board */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Mini Column 1: Active Planning */}
                <div className="p-3.5 rounded-xl bg-surface-dark-base/70">
                  <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-300">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary-container" aria-hidden="true" /> Calendar Stream</span>
                    <span className="text-[11px] text-slate-500">Upcoming Items</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="p-2.5 rounded-lg bg-surface-dark-elevated shadow-sm">
                      <span className="text-[10px] uppercase font-bold text-primary-fixed-dim">Product Launch</span>
                      <p className="text-xs font-medium text-white truncate">Omnichannel Announcement</p>
                      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                        <span>Launch Live</span>
                        <span className="text-green-400">Ready</span>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-dark-elevated shadow-sm">
                      <span className="text-[10px] uppercase font-bold text-secondary-fixed-dim">Influencer Drive</span>
                      <p className="text-xs font-medium text-white truncate">Tier 1 Keynote Briefing</p>
                      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                        <span>Early Stage</span>
                        <span className="text-amber-400">Pending Review</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Mini Column 2: Content Studio */}
                <div className="p-3.5 rounded-xl bg-surface-dark-base/70">
                  <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-300">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim" aria-hidden="true" /> Asset Matrix</span>
                    <span className="text-[11px] text-slate-500">Asset Library</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="p-2.5 rounded-lg bg-surface-dark-elevated shadow-sm">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="material-symbols-outlined text-sm text-primary-container">photo_library</span>
                        <span className="text-xs font-medium text-white">Visual Deck</span>
                      </div>
                      <div className="w-full bg-surface-dark-base h-1.5 rounded-full overflow-hidden">
                        <div className="bg-primary-container h-full w-4/5 rounded-full" />
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 block">Rendered &amp; approved</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-dark-elevated shadow-sm">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="material-symbols-outlined text-sm text-secondary-fixed-dim">schedule_send</span>
                        <span className="text-xs font-medium text-white">Social Dispatch</span>
                      </div>
                      <span className="text-[10px] text-slate-400">Auto-pacing enabled across X &amp; LinkedIn</span>
                    </div>
                  </div>
                </div>
                {/* Mini Column 3: Velocity Telemetry */}
                <div className="p-3.5 rounded-xl bg-surface-dark-base/70">
                  <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-300">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" /> Telemetry</span>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-surface-dark-elevated flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400">Campaign Velocity</span>
                      <span className="text-lg font-headline font-bold text-white mt-1">Tracked in Real Time</span>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-dark-elevated flex flex-col justify-between">
                      <span className="text-[10px] text-slate-400">Sign-Off Latency</span>
                      <span className="text-lg font-headline font-bold text-white mt-1">On Demand</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Workspace Footer Ticker */}
              <div className="px-6 py-3 bg-surface-dark-base/90 flex flex-wrap items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="material-symbols-outlined text-sm text-primary-container">synchronize</span>
                  Synchronized with Focus Owl Autonomic Core
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

ProductsFlagshipDay2Do.displayName = "ProductsFlagshipDay2Do";
