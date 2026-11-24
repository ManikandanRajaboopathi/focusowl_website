import { Container, Icon } from "@/components/ui";

interface ApproachStep {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
}

const steps: ApproachStep[] = [
  {
    id: "discover",
    number: "01",
    icon: "troubleshoot",
    title: "Discover",
    description:
      "In-depth technical discovery, business domain mapping, and operational bottleneck analysis.",
    badge: "Scope Audit",
  },
  {
    id: "plan",
    number: "02",
    icon: "account_tree",
    title: "Plan",
    description:
      "Architectural roadmapping, system modeling, data schema planning, and feasibility benchmarks.",
    badge: "System Design",
  },
  {
    id: "design",
    number: "03",
    icon: "palette",
    title: "Design",
    description:
      "Intuitive UI/UX design systems, component libraries, and interactive high-fidelity specifications.",
    badge: "Figma & Specs",
  },
  {
    id: "develop",
    number: "04",
    icon: "code",
    title: "Develop",
    description:
      "Clean, modular codecraft, automated testing pipelines, and test-driven engineering.",
    badge: "Sprint CI/CD",
  },
  {
    id: "deploy",
    number: "05",
    icon: "rocket_launch",
    title: "Deploy",
    description:
      "Automated zero-downtime CI/CD deployment, security validation, and performance benchmarking.",
    badge: "Zero-Downtime",
  },
  {
    id: "support",
    number: "06",
    icon: "published_with_changes",
    title: "Support",
    description:
      "Continuous telemetry monitoring, lifecycle maintenance, service governance, and proactive scaling.",
    badge: "Telemetry",
  },
];

/** Six-step delivery methodology. */
export function ServicesApproach() {
  return (
    <section className="w-full bg-surface-canvas py-space-xl lg:py-24">
      <Container>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-space-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container-low mb-space-xs">
            <span className="font-label-eyebrow text-label-eyebrow uppercase text-primary tracking-widest">
              Delivery Methodology
            </span>
          </div>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight mb-space-xs">
            Our Engineering Approach
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            A disciplined, iterative delivery framework built for architectural
            integrity and zero technical debt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-space-md">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative bg-surface-pure rounded-xl p-space-md flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-space-md">
                  <span className="font-headline text-headline-md text-primary-container">
                    {step.number}
                  </span>
                  <Icon
                    name={step.icon}
                    className="text-text-secondary-dark text-[20px]"
                  />
                </div>
                <h4 className="font-headline text-headline-sm text-text-primary-dark mb-1">
                  {step.title}
                </h4>
                <p className="font-body-sm text-body-sm text-text-secondary-dark">
                  {step.description}
                </p>
              </div>
              <div className="mt-4 pt-3 bg-surface-container-low/50 rounded p-2 text-center">
                <span className="font-label-eyebrow text-label-eyebrow text-primary uppercase">
                  {step.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

ServicesApproach.displayName = "ServicesApproach";
