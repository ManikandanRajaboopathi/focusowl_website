import { Container, Icon } from "@/components/ui";

interface TechCategory {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

const categories: TechCategory[] = [
  {
    id: "frontend",
    icon: "web",
    title: "Frontend Engineering",
    description:
      "High-performance web apps built with modern declarative UI paradigms and fluid animations.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Web Standards"],
  },
  {
    id: "backend",
    icon: "api",
    title: "Backend & API Development",
    description:
      "Distributed backends, high-concurrency event queues, and robust enterprise schemas.",
    tags: ["Node.js", "Go", "Python", "GraphQL", "REST", "Event-Driven"],
  },
  {
    id: "database",
    icon: "database",
    title: "Database Architecture",
    description:
      "ACID compliance, distributed data stores, index tuning, and fast cache layers.",
    tags: [
      "PostgreSQL",
      "Redis",
      "Distributed Stores",
      "Schema Optimization",
    ],
  },
  {
    id: "cloud-devops",
    icon: "cloud",
    title: "Cloud & DevOps",
    description:
      "Zero-trust cloud infrastructure, automated releases, and container orchestration.",
    tags: ["AWS", "GCP", "Docker", "Kubernetes", "CI/CD Automation"],
  },
  {
    id: "ai-integrations",
    icon: "memory",
    title: "AI Integrations",
    description:
      "Contextual LLM tooling, autonomous agents, and enterprise proprietary vector stores.",
    tags: [
      "LLM Orchestration",
      "Agent Workflows",
      "RAG Pipelines",
      "Embeddings",
    ],
  },
  {
    id: "enterprise-systems",
    icon: "account_balance",
    title: "Enterprise Systems",
    description:
      "Identity federation, governance protocols, and graceful legacy migration adaptors.",
    tags: [
      "ERP/CRM Integration",
      "IAM Governance",
      "Webhooks",
      "Legacy Modernization",
    ],
  },
];

/** Dark technology capabilities matrix. */
export function ServicesTechCapabilities() {
  return (
    <section className="w-full bg-surface-dark-base text-surface-pure py-space-xl lg:py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48rem] h-[28rem] bg-primary-container/10 blur-[120px] pointer-events-none rounded-full"
      />
      <Container className="relative z-10">
        <div className="flex flex-col items-start max-w-3xl mb-space-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-dark-elevated text-primary-fixed mb-space-xs shadow-sm">
            <span className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-primary-fixed-dim">
              Stack Ecosystem
            </span>
          </div>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-surface-pure tracking-tight mb-space-xs">
            Modern Technology Capabilities
          </h2>
          <p className="font-body-md text-body-md text-outline-variant">
            Built on resilient, industry-standard engineering stacks calibrated
            for security, speed, and maintainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-surface-dark-elevated/90 backdrop-blur-md rounded-xl p-space-lg shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="flex items-center gap-3 mb-space-md">
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface-dark-base text-primary-container">
                  <Icon name={category.icon} className="text-[22px]" />
                </span>
                <h3 className="font-headline text-headline-sm text-surface-pure">
                  {category.title}
                </h3>
              </div>
              <p className="font-body-sm text-body-sm text-outline-variant mb-space-md">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded bg-surface-dark-base text-tertiary-fixed text-label-sm font-label-sm"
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

ServicesTechCapabilities.displayName = "ServicesTechCapabilities";
