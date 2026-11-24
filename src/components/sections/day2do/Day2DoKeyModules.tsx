import { Icon } from "@/components/ui";

/**
 * Three Key Modules — export focus_owl_tech_day2do_product/code.html §3.
 * Plan/finalize/deploy product pillars; descriptive, no operational guarantees.
 * Refinements (Phase 4.6 Day2Do visual review): "immutable audit trails" →
 * versioned audit records; "predictive"/automated-compliance claims neutralized.
 */
export function Day2DoKeyModules() {
  const modules = [
    {
      icon: "calendar_view_week",
      title: "Integrated Campaign & Content Hub",
      description:
        "Plan, organize, and view all active campaigns across every channel in a unified visual timeline with zero departmental silos.",
      chips: ["Unified Timeline", "Channel Filters", "Live Asset Linking"],
    },
    {
      icon: "verified_user",
      title: "Frictionless Collaborative Approvals",
        description:
          "Streamline stakeholder sign-offs with multi-tier compliance checks, contextual inline reviews, and versioned audit records before launch.",
        chips: ["One-Click Sign-Offs", "Compliance Checks", "Version Control"],
    },
    {
        icon: "cell_tower",
        title: "Multi-Channel Dispatch",
        description:
          "Schedule, sequence, and synchronize content across social networks and digital endpoints with pacing recommendations.",
        chips: ["Smart Queueing", "Omnichannel Sync", "Release Scheduling"],
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-margin py-space-xl">
      <div className="text-center max-w-2xl mx-auto mb-space-xl">
        <span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary font-bold">Engineered for Frictionless Work</span>
        <h2 className="font-headline-xl text-headline-xl text-text-primary-dark mt-space-xs mb-space-xs tracking-tight">Three pillars of daily marketing precision.</h2>
        <p className="font-body-md text-body-md text-text-secondary-dark">
          Everything your marketing organization needs to ideate, finalize, and deploy without tool sprawl.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {modules.map((module) => (
          <div key={module.title} className="p-space-lg rounded-2xl bg-surface-pure shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-surface-container-high text-primary flex items-center justify-center mb-space-md group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                <Icon name={module.icon} className="text-[26px]" />
              </div>
              <h3 className="font-headline-md text-headline-md text-text-primary-dark mb-space-xs">{module.title}</h3>
              <p className="font-body-md text-body-md text-text-secondary-dark mb-space-md leading-relaxed">{module.description}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-space-xs">
              {module.chips.map((chip) => (
                <span key={chip} className="px-2.5 py-1 rounded-md bg-surface-canvas text-on-surface-variant font-label-sm text-label-sm">{chip}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

Day2DoKeyModules.displayName = "Day2DoKeyModules";
