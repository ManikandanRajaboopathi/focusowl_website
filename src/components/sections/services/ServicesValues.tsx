import Image from "next/image";
import { Container, Icon } from "@/components/ui";

interface ValuePillar {
  id: string;
  icon: string;
  title: string;
  description: string;
}

const pillars: ValuePillar[] = [
  {
    id: "architecture-first",
    icon: "architecture",
    title: "Architecture-First Engineering",
    description:
      "Resilient technical foundations engineered to eliminate tech debt from day one, anticipating future scaling bottlenecks before writing code.",
  },
  {
    id: "scalable",
    icon: "extension",
    title: "Scalable & Maintainable Solutions",
    description:
      "Modular codebases, declarative component hierarchies, and documented schemas built for easy engineering onboarding and long lifecycle durability.",
  },
  {
    id: "business-focused",
    icon: "trending_up",
    title: "Business-Focused Development",
    description:
      "Technology decisions strictly aligned with measurable business outcomes, speed to market, reduced operational friction, and operational clarity.",
  },
  {
    id: "transparent",
    icon: "visibility",
    title: "Transparent Collaboration",
    description:
      "Direct technical communication, continuous sprint visibility, shared GitHub workflows, and collaborative roadmapping without bureaucratic layers.",
  },
  {
    id: "product-thinking",
    icon: "psychology",
    title: "Long-Term Product Thinking",
    description:
      "Engineering that treats client systems with the same ownership, care, and continuous refinement as our own flagship products.",
  },
];

/** Why Focus Owl Tech — brand seal + five value pillars. */
export function ServicesValues() {
  return (
    <section className="w-full bg-surface-pure py-space-xl lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-5 flex flex-col items-start pr-0 lg:pr-space-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container-low mb-space-xs">
              <span className="font-label-eyebrow text-label-eyebrow uppercase text-primary tracking-widest">
                Our Engineering Values
              </span>
            </div>
            <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight mb-space-md">
              Why Engineering Teams &amp; Leaders Choose Focus Owl Tech
            </h2>
            <p className="font-body-md text-body-md text-text-secondary-dark mb-space-lg">
              We avoid quick, brittle workarounds. Every line of code,
              infrastructure template, and pipeline is authored with long-term
              ownership standards.
            </p>

            <div className="w-full bg-surface-canvas rounded-xl p-space-md flex items-center gap-space-md shadow-sm">
              <Image
                src="/images/focus-owl-tech-logo.jpg"
                alt="Focus Owl Tech Brand Emblem"
                width={64}
                height={64}
                className="w-16 h-16 object-contain rounded-lg bg-surface-pure p-1 shadow-sm"
              />
              <div className="flex flex-col">
                <span className="font-headline text-headline-sm text-text-primary-dark leading-tight">
                  Focus Owl Tech
                </span>
                <span className="font-label-eyebrow text-label-eyebrow uppercase text-primary-container tracking-wider mt-0.5">
                  Focus • Innovate • Solve
                </span>
                <span className="font-body-sm text-body-sm text-text-secondary-dark mt-1">
                  Institutional integrity in modern code.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-space-md">
            {pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-surface-canvas rounded-xl p-space-md flex items-start gap-space-md shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-container-low text-primary-container flex items-center justify-center shrink-0">
                  <Icon name={pillar.icon} className="text-[20px]" />
                </div>
                <div>
                  <h3 className="font-headline text-headline-sm text-text-primary-dark mb-1">
                    {pillar.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-secondary-dark">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

ServicesValues.displayName = "ServicesValues";
