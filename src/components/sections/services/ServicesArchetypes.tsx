import { Container, Icon } from "@/components/ui";

interface Archetype {
  id: string;
  icon: string;
  title: string;
  description: string;
  bullets: string[];
}

const archetypes: Archetype[] = [
  {
    id: "startups",
    icon: "rocket",
    title: "Startups & SaaS Founders",
    description:
      "Rapid MVP engineering, scalable multi-tenant foundations, and agile product architecture built for rapid validation and swift investor demos.",
    bullets: ["Fast MVP Execution", "Multi-Tenant Core"],
  },
  {
    id: "smb",
    icon: "store",
    title: "Small & Medium Businesses",
    description:
      "Workflow automation, bespoke software to replace fragmented SaaS subscriptions, and consolidated operational views that cut overhead.",
    bullets: ["Tool Consolidation", "Unified Data Dashboards"],
  },
  {
    id: "enterprises",
    icon: "corporate_fare",
    title: "Enterprises",
    description:
      "Mission-critical modernization, high-concurrency systems, legacy migration without operational downtime, and strict enterprise governance.",
    bullets: ["Legacy Decoupling", "Compliance Protocols"],
  },
  {
    id: "digital-products",
    icon: "group_work",
    title: "Digital Product Companies",
    description:
      "Dedicated engineering pod extensions, performance and latency tuning, and senior architectural governance to boost sprint throughput.",
    bullets: ["Pod Augmentation", "Codebase Governance"],
  },
];

/** Four business archetype cards. */
export function ServicesArchetypes() {
  return (
    <section className="w-full bg-surface-canvas py-space-xl lg:py-24">
      <Container>
        <div className="flex flex-col items-start max-w-3xl mb-space-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container-low mb-space-xs">
            <span className="font-label-eyebrow text-label-eyebrow uppercase text-primary tracking-widest">
              Business Archetypes
            </span>
          </div>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight mb-space-xs">
            Tailored Solutions for Every Growth Stage
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            Whether you are launching your first foundational software core or
            modernizing a mission-critical conglomerate, we calibrate scope to
            match strategic objectives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {archetypes.map((archetype) => (
            <div
              key={archetype.id}
              className="bg-surface-pure rounded-xl p-space-lg flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-low text-primary flex items-center justify-center mb-space-md">
                  <Icon name={archetype.icon} className="text-[22px]" />
                </div>
                <h3 className="font-headline text-headline-sm text-text-primary-dark mb-space-xs">
                  {archetype.title}
                </h3>
                <p className="font-body-sm text-body-sm text-text-secondary-dark mb-space-md">
                  {archetype.description}
                </p>
              </div>
              <ul className="pt-space-sm space-y-2 font-label-sm text-label-sm text-text-secondary-dark">
                {archetype.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <Icon
                      name="check_circle"
                      className="text-primary-container text-[16px]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

ServicesArchetypes.displayName = "ServicesArchetypes";
