import { Container, Icon } from "@/components/ui";

interface ProcessStep {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    id: "discover",
    number: "01",
    icon: "search_insights",
    title: "Discover",
    description:
      "In-depth domain analysis, requirement decomposition, and operational bottleneck discovery.",
  },
  {
    id: "architect",
    number: "02",
    icon: "account_tree",
    title: "Architect",
    description:
      "Resilient schema modeling, scalable system architecture, and security boundary definition.",
  },
  {
    id: "develop",
    number: "03",
    icon: "data_object",
    title: "Develop",
    description:
      "Clean, modular codecraft, automated test suites, and continuous integration pipelines.",
  },
  {
    id: "deliver",
    number: "04",
    icon: "rocket_launch",
    title: "Deliver",
    description:
      "Seamless, hardened deployment, performance validation, and zero-downtime rollout.",
  },
  {
    id: "evolve",
    number: "05",
    icon: "monitoring",
    title: "Evolve",
    description:
      "Continuous telemetry monitoring, user feedback iteration, and autonomic scaling.",
  },
];

/** Five-step methodology flow (export §5). */
export function AboutProcess() {
  return (
    <section className="w-full bg-surface-pure py-space-xl border-b border-border-light">
      <Container>
        <div className="flex flex-col gap-space-xs max-w-2xl mb-space-xl">
          <span className="font-label-eyebrow text-label-eyebrow text-primary tracking-widest uppercase">
            Our Methodology
          </span>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight">
            Engineering with Rigor and Intent
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            Our development lifecycle bridges meticulous strategic discovery
            with disciplined codecraft and continuous operational evolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter relative">
          {steps.map((step) => (
            <div
              key={step.id}
              className="p-space-md rounded-xl bg-surface-canvas border border-border-light flex flex-col gap-3 relative hover:border-primary-container/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-primary-container/10 text-primary font-headline text-[16px] font-bold flex items-center justify-center">
                  {step.number}
                </span>
                <Icon name={step.icon} className="text-primary text-[22px]" />
              </div>
              <h3 className="font-headline text-headline-sm text-text-primary-dark">
                {step.title}
              </h3>
              <p className="font-body-sm text-body-sm text-text-secondary-dark leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

AboutProcess.displayName = "AboutProcess";
