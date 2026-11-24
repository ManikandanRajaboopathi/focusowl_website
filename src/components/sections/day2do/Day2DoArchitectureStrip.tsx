import { Icon } from "@/components/ui";

/**
 * Enterprise Foundations / Focus Owl Tech Architecture Strip — export code.html §4.
 * Refinements (Phase 4.6 Day2Do visual review): claims neutralized — encryption,
 * immutable activity histories, instant synchronization described as planned
 * capabilities, not verified operational guarantees.
 */
export function Day2DoArchitectureStrip() {
  const items = [
      {
        icon: "memory",
        title: "Powered by Focus Owl Core Engine",
        description: "Cloud orchestration across distributed teams, with synchronization planned for launch.",
      },
      {
        icon: "security",
        title: "Security-Focused Architecture",
        description:
          "Role-based access control and audit trails — security design goals, with persistence planned for early access.",
      },
    {
      icon: "extension",
      title: "Interoperable with Future Focus Owl Modules",
      description:
        "Direct integration paths into autonomous guard systems, advanced mesh ops, and executive dashboards.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-margin py-space-lg" id="architecture">
      <div className="p-space-xl rounded-2xl bg-surface-pure shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-lg">
          <div>
            <span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary font-bold">Under the Hood</span>
            <h3 className="font-headline-lg text-headline-lg text-text-primary-dark mt-1">The Focus Owl Tech Advantage</h3>
          </div>
          <p className="font-body-sm text-body-sm text-text-secondary-dark max-w-md">
            Day2Do is not an isolated point-solution. It inherits the core infrastructure reliability and telemetry of the broader Focus Owl platform.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter pt-space-md">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-space-sm">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high text-primary flex items-center justify-center shrink-0">
                <Icon name={item.icon} className="text-[20px]" />
              </div>
              <div>
                <h4 className="font-headline-sm text-[16px] text-text-primary-dark font-semibold">{item.title}</h4>
                <p className="font-body-sm text-body-sm text-text-secondary-dark mt-1 leading-normal">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Day2DoArchitectureStrip.displayName = "Day2DoArchitectureStrip";
