import { Container, Icon } from "@/components/ui";

interface Principle {
  icon: string;
  eyebrow: string;
  title: string;
  description: string;
  footerIcon: string;
  footerText: string;
}

const principles: Principle[] = [
  {
    icon: "hub",
    eyebrow: "01 / ELASTICITY",
    title: "Scalable Architecture",
    description:
      "Resilient system models and modular decoupling designed to handle exponential traffic surges and dataset expansions seamlessly.",
    footerIcon: "check_circle",
    footerText: "Linear horizontal scaling",
  },
  {
    icon: "security",
    eyebrow: "02 / IMMUNITY",
    title: "Security-First Development",
    description:
      "Zero-trust protocols, strict data isolation, tokenized authentication, and defensive engineering from initial commit to deployment.",
    footerIcon: "check_circle",
    footerText: "Defense-in-depth posture",
  },
  {
    icon: "speed",
    eyebrow: "03 / VELOCITY",
    title: "Performance Optimization",
    description:
      "Sub-second response times, minimized bundle footprints, aggressive caching tiers, and algorithmic query indexing.",
    footerIcon: "check_circle",
    footerText: "Optimized render pipelines",
  },
  {
    icon: "code",
    eyebrow: "04 / LONGEVITY",
    title: "Maintainable Code",
    description:
      "Declarative component hierarchies, comprehensive type safety, clean code craft, automated test suites, and robust technical documentation.",
    footerIcon: "check_circle",
    footerText: "Strict TypeScript linting",
  },
];

/**
 * Engineering Principles (export focus_owl_tech_technologies/code.html §3).
 */
export function TechnologiesPrinciples() {
  return (
    <section className="w-full py-20 bg-surface">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-eyebrow text-label-eyebrow uppercase font-bold tracking-wider mb-3">
            ENGINEERING STANDARDS
          </div>
          <h2 className="font-headline-xl text-headline-xl font-bold text-on-surface tracking-tight mb-4">
            Built for Performance. Designed for Growth.
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Every line of code and infrastructure component adheres to rigorous
            engineering benchmarks designed to eliminate technical debt early.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((principle) => (
            <div
              key={principle.title}
              className="bg-surface-pure rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-surface-container-high text-primary flex items-center justify-center mb-6">
                  <Icon name={principle.icon} className="text-[22px]" />
                </div>
                <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase font-bold tracking-wider">
                  {principle.eyebrow}
                </span>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mt-1 mb-3">
                  {principle.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {principle.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-surface-container-high flex items-center gap-2 text-primary font-label-sm text-label-sm font-semibold">
                <Icon name={principle.footerIcon} className="text-[16px]" />
                {principle.footerText}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

TechnologiesPrinciples.displayName = "TechnologiesPrinciples";
