import { Container, Icon } from "@/components/ui";

interface ServiceCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

const services: ServiceCard[] = [
  {
    id: "custom-software",
    icon: "terminal",
    title: "Custom Software Development",
    description:
      "Tailored business applications, workflow systems, bespoke architecture, and scalable software solutions designed specifically for your proprietary competitive moat.",
    tags: ["Tailored Workflows", "Bespoke Architecture", "Domain Models"],
  },
  {
    id: "saas-product",
    icon: "cloud_sync",
    title: "SaaS Product Development",
    description:
      "End-to-end SaaS engineering, multi-tenant architectures, subscription systems, metering engines, and scalable product development built to handle rapid user surges.",
    tags: ["Multi-Tenancy", "Subscription Ops", "Usage Metering"],
  },
  {
    id: "crm-erp",
    icon: "dataset",
    title: "Enterprise CRM & ERP Solutions",
    description:
      "Custom CRM, ERP, inventory management, business process management, and operational automation that consolidate silos and accelerate transaction processing.",
    tags: ["Custom ERP/CRM", "Inventory Engines", "BPM Workflows"],
  },
  {
    id: "web-mobile",
    icon: "devices",
    title: "Web & Mobile App Development",
    description:
      "Modern, responsive web platforms, progressive web applications (PWA), and cross-platform mobile solutions with fluid ergonomics and responsive interaction.",
    tags: [
      "Cross-Platform iOS/Android",
      "Responsive PWAs",
      "Design Systems",
    ],
  },
  {
    id: "cloud-backend",
    icon: "dns",
    title: "Cloud & Backend Engineering",
    description:
      "Scalable APIs, microservices, backend architectures, database optimization, cloud infrastructure, and third-party integrations engineered for fault tolerance.",
    tags: ["Microservices", "Database Tuning", "Zero-Trust Cloud"],
  },
  {
    id: "ai-automation",
    icon: "smart_toy",
    title: "AI & Business Automation",
    description:
      "AI-powered workflows, intelligent assistants, practical generative & predictive agents, process automation, and business system integrations with strict data governance.",
    tags: ["Autonomic Agents", "RAG Pipelines", "Intelligent RPA"],
  },
];

/** Core services grid — six capability cards (`#core-services`). */
export function ServicesCore() {
  return (
    <section
      id="core-services"
      className="w-full bg-surface-pure py-space-xl lg:py-24 scroll-mt-20"
    >
      <Container>
        <div className="flex flex-col items-start max-w-3xl mb-space-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container-low mb-space-xs">
            <span className="font-label-eyebrow text-label-eyebrow uppercase text-primary tracking-widest">
              Capabilities &amp; Specializations
            </span>
          </div>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight mb-space-xs">
            Purpose-Built Engineering for High-Growth Operations
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            We pair technical precision with product velocity to construct
            resilient digital assets that scale smoothly without architectural
            re-writes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-surface-canvas rounded-xl p-space-lg flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-surface-container-low group-hover:bg-primary-container flex items-center justify-center text-primary-container group-hover:text-on-primary transition-colors mb-space-md">
                  <Icon name={service.icon} className="text-[26px]" />
                </div>
                <h3 className="font-headline text-headline-sm text-text-primary-dark mb-space-xs">
                  {service.title}
                </h3>
                <p className="font-body-sm text-body-sm text-text-secondary-dark mb-space-md">
                  {service.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-space-sm">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-surface-pure text-text-primary-dark font-label-sm text-label-sm shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

ServicesCore.displayName = "ServicesCore";
