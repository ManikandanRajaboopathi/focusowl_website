import { Icon } from "@/components/ui";

const steps = [
  {
    marker: "01",
    icon: "assignment",
    title: "Share Your Requirements",
    description:
      "Detail your technical goals, existing architecture, operational bottlenecks, or strategic business objectives through our secure enquiry channel.",
    footerLabel: "Zero obligation or lock-in",
    footerIcon: "verified",
  },
  {
    marker: "02",
    icon: "forum",
    title: "Discuss the Right Solution",
    description:
      "Connect with our senior engineering architects for a zero-fluff discovery call to review technical feasibility, architectural options, and trade-offs.",
    footerLabel: "Direct engineer consultation",
    footerIcon: "group",
  },
  {
    marker: "03",
    icon: "rocket_launch",
    title: "Plan the Next Steps",
    description:
      "Receive a transparent engineering roadmap, milestone deliverables, senior team composition, and precise scope before execution begins.",
    footerLabel: "Transparent engineering roadmap",
    footerIcon: "timeline",
  },
] as const;

/**
 * "What Happens Next?" — process cards (export `focus_owl_tech_contact_us/code.html` §3).
 * Refinement (user visual approval — Phase 4.7): step-3 footer label neutralized
 * ("Full milestone predictability" → "Transparent engineering roadmap").
 * Copy otherwise preserved; cosmetic restructuring only.
 */
export function ContactProcess() {
  return (
    <section className="w-full bg-surface-canvas py-space-xl">
      <div className="max-w-[1280px] mx-auto px-margin">
        {/* Process Header */}
        <div className="flex flex-col items-center text-center gap-space-xs max-w-2xl mx-auto mb-space-xl">
          <span className="font-label-eyebrow text-label-eyebrow text-primary uppercase tracking-widest">
            TRANSPARENT ENGAGEMENT
          </span>
          <h2 className="font-headline-xl text-headline-xl text-text-primary-dark tracking-tight">
            What Happens Next?
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            A clear, predictable engineering roadmap from your initial inquiry
            to architectural kickoff.
          </p>
        </div>

        {/* 3 Sequential Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter relative">
          {steps.map((step) => (
            <div
              key={step.marker}
              className="relative bg-surface-container-lowest p-8 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col justify-between group hover:shadow-[0_12px_24px_-4px_rgba(15,23,42,0.08)] transition-all"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-headline-md text-headline-md font-bold text-primary">
                    {step.marker}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                    <Icon name={step.icon} className="text-[20px]" />
                  </div>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-text-primary-dark font-bold">
                  {step.title}
                </h3>
                <p className="font-body-md text-body-md text-text-secondary-dark leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 pt-4 flex items-center gap-2 text-primary font-label-sm text-label-sm">
                <Icon name={step.footerIcon} className="text-[16px]" />
                <span>{step.footerLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

ContactProcess.displayName = "ContactProcess";
