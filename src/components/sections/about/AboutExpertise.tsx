import { Container, Icon } from "@/components/ui";

interface ExpertiseCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  footer: string;
}

const expertise: ExpertiseCard[] = [
  {
    id: "custom-engineering",
    icon: "code",
    title: "Custom Software Engineering",
    description:
      "Architecting resilient, high-concurrency enterprise software tailored to mission-critical business requirements.",
    footer: "Bespoke Architecture",
  },
  {
    id: "saas-product",
    icon: "cloud_circle",
    title: "SaaS Product Development",
    description:
      "Designing, launching, and iterating scalable multi-tenant cloud platforms built on modern distributed systems.",
    footer: "Multi-Tenant Scale",
  },
  {
    id: "crm-erp",
    icon: "hub",
    title: "Enterprise CRM and ERP Solutions",
    description:
      "Unifying fragmented operational workflows, customer touchpoints, and resource planning into cohesive digital systems.",
    footer: "Unified Operations",
  },
  {
    id: "cloud-backend",
    icon: "dns",
    title: "Cloud and Backend Architecture",
    description:
      "Robust microservices, event-driven pipelines, zero-downtime scalability, and multi-region deployment fabrics.",
    footer: "Zero-Downtime High Resilience",
  },
  {
    id: "automation",
    icon: "auto_mode",
    title: "Business Automation",
    description:
      "Eliminating friction and repetitive overhead with automated workflows, intelligent rule engines, and autonomic processes.",
    footer: "Streamlined Workflows",
  },
  {
    id: "ai-integrations",
    icon: "smart_toy",
    title: "AI Integrations",
    description:
      "Pragmatic implementation of generative and predictive AI, adaptive agent frameworks, and contextual model integration.",
    footer: "Predictive & Adaptive Agents",
  },
];

/** Six technical expertise cards (export §3). */
export function AboutExpertise() {
  return (
    <section className="w-full bg-surface-canvas py-space-xl border-b border-border-light">
      <Container>
        <div className="flex flex-col gap-space-xs max-w-2xl mb-space-xl">
          <span className="font-label-eyebrow text-label-eyebrow text-primary tracking-widest uppercase">
            Core Capabilities
          </span>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight">
            Our Technical Expertise
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            Disciplined engineering practices applied across enterprise software
            design, infrastructure stability, and autonomous workflow
            architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {expertise.map((item) => (
            <div
              key={item.id}
              className="group p-space-lg rounded-xl bg-surface-pure border border-border-light shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-space-md">
                <span className="w-12 h-12 rounded-lg bg-surface-canvas border border-border-light flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-surface-pure transition-colors">
                  <Icon name={item.icon} className="text-[24px]" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-text-primary-dark">
                    {item.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-secondary-dark leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-border-light flex items-center gap-1.5 text-text-secondary-dark font-label-sm text-label-sm">
                <Icon
                  name="verified"
                  className="text-[16px] text-primary"
                />
                {item.footer}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

AboutExpertise.displayName = "AboutExpertise";
