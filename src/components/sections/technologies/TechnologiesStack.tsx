import { Container, Icon } from "@/components/ui";

interface StackChip {
  /** CSS color token for the status dot */
  dot: string;
  label: string;
}

interface StackCategory {
  id: string;
  icon: string;
  tier: string;
  title: string;
  description: string;
  groupTitle: string;
  chips: StackChip[];
}

const categories: StackCategory[] = [
  {
    id: "frontend",
    icon: "desktop_windows",
    tier: "Client Tier",
    title: "Frontend Development",
    description:
      "Responsive, accessible, and high-performance client architectures engineered for fluid reactivity and seamless state management.",
    groupTitle: "Frameworks & Languages",
    chips: [
      { dot: "bg-primary-container", label: "React.js" },
      { dot: "bg-on-surface", label: "Next.js" },
      { dot: "bg-primary", label: "TypeScript" },
      { dot: "bg-tertiary", label: "JavaScript (ESNext)" },
      { dot: "bg-tertiary-fixed-dim", label: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    icon: "terminal",
    tier: "Runtime Core",
    title: "Backend Engineering",
    description:
      "Resilient server-side runtimes, asynchronous message queues, and high-throughput APIs constructed with deterministic failure tolerance.",
    groupTitle: "Runtimes & Protocols",
    chips: [
      { dot: "bg-tertiary-container", label: "Node.js" },
      { dot: "bg-secondary", label: "Express.js" },
      { dot: "bg-primary-container", label: "REST APIs" },
      { dot: "bg-surface-tint", label: "WebSockets" },
      { dot: "bg-primary", label: "Microservices Architecture" },
    ],
  },
  {
    id: "database",
    icon: "database",
    tier: "Persistence",
    title: "Databases & Storage",
    description:
      "ACID-compliant relational engines, flexible document stores, and real-time synchronization pipelines with rigorous backup redundancy.",
    groupTitle: "Engines & Stores",
    chips: [
      { dot: "bg-primary-container", label: "PostgreSQL" },
      { dot: "bg-tertiary", label: "MySQL" },
      { dot: "bg-tertiary-container", label: "MongoDB" },
      { dot: "bg-brand-azure-hover", label: "Firebase" },
    ],
  },
  {
    id: "cloud",
    icon: "cloud",
    tier: "Cloud Fabric",
    title: "Cloud & DevOps",
    description:
      "Containerized deployment pipelines, zero-downtime releases, and scalable cloud platforms governed by immutable infrastructure-as-code.",
    groupTitle: "Infra & CI/CD",
    chips: [
      { dot: "bg-primary-container", label: "AWS" },
      { dot: "bg-surface-tint", label: "DigitalOcean" },
      { dot: "bg-primary", label: "Docker" },
      { dot: "bg-tertiary", label: "Nginx" },
      { dot: "bg-on-surface", label: "GitHub Actions" },
      { dot: "bg-primary-container", label: "CI/CD Pipelines" },
    ],
  },
  {
    id: "mobile",
    icon: "phone_iphone",
    tier: "Edge Mobile",
    title: "Mobile Development",
    description:
      "Native-grade cross-platform mobile experiences with shared logic, offline-first sync capabilities, and platform-specific haptic execution.",
    groupTitle: "Mobile Ecosystem",
    chips: [
      { dot: "bg-primary-container", label: "React Native" },
      { dot: "bg-surface-tint", label: "Cross-Platform Applications" },
      { dot: "bg-primary", label: "Native iOS/Android Bridges" },
    ],
  },
  {
    id: "ai",
    icon: "smart_toy",
    tier: "Intelligence",
    title: "AI & Automation",
    description:
      "Intelligent cognitive workflows, contextual LLM agents, and deep enterprise system integrations delivering consistent business output.",
    groupTitle: "AI & Workflows",
    chips: [
      { dot: "bg-primary-container", label: "AI API Integrations" },
      { dot: "bg-tertiary", label: "LLM-Powered Applications" },
      { dot: "bg-brand-azure-hover", label: "Intelligent Workflow Automation" },
      { dot: "bg-on-surface", label: "Third-Party Integrations" },
    ],
  },
];

/**
 * Stack Architecture (export focus_owl_tech_technologies/code.html §2).
 * 6-category card matrix — reuses the ServicesTechCapabilities pattern.
 */
export function TechnologiesStack() {
  return (
    <section className="w-full py-20 bg-surface-canvas" id="tech-stack">
      <Container>
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-primary font-label-eyebrow text-label-eyebrow uppercase font-bold tracking-wider mb-3">
            STACK ARCHITECTURE
          </div>
          <h2 className="font-headline-xl text-headline-xl font-bold text-on-surface tracking-tight mb-4">
            Modern, Resilient Technologies Calibrated for Enterprise Scale
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Curated modern tools, frameworks, and infrastructure standards chosen
            for performance, stability, and maintainability across
            high-concurrency environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col justify-between bg-surface-pure rounded-2xl p-6 sm:p-8 shadow-[0_1px_4px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_-4px_rgba(15,23,42,0.08)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary shadow-sm">
                    <Icon name={category.icon} className="text-[24px]" />
                  </div>
                  <span className="font-label-eyebrow text-label-eyebrow uppercase px-2.5 py-1 rounded-full bg-surface-container-low text-secondary font-bold">
                    {category.tier}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2">
                  {category.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 leading-relaxed">
                  {category.description}
                </p>
              </div>
              <div>
                <div className="font-label-eyebrow text-label-eyebrow uppercase text-secondary font-bold tracking-wider mb-3">
                  {category.groupTitle}
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.chips.map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-label-sm font-medium"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full ${chip.dot}`}
                      />
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

TechnologiesStack.displayName = "TechnologiesStack";
