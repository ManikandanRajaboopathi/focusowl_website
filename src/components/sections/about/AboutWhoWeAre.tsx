import { Container, Icon } from "@/components/ui";

/** Who we are + mission/vision dual cards (export §2). */
export function AboutWhoWeAre() {
  return (
    <section className="w-full bg-surface-pure py-space-xl border-b border-border-light">
      <Container>
        <div className="flex flex-col gap-space-sm max-w-3xl mb-space-xl">
          <span className="font-label-eyebrow text-label-eyebrow text-primary tracking-widest uppercase">
            Who We Are
          </span>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight">
            A Dual-Engine Engineering and Product Company
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark leading-relaxed">
            Focus Owl Tech operates on a dual-engine architecture: we architect
            and deliver bespoke, mission-critical custom enterprise software
            solutions for complex operational ecosystems, while simultaneously
            engineering and scaling our own proprietary multi-product SaaS
            suite. This complementary model ensures our technologies remain
            battle-tested, pragmatic, and continuously innovative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="relative p-space-lg rounded-xl bg-surface-canvas border border-border-light flex flex-col gap-space-md shadow-sm hover:border-primary-container/40 transition-all">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="w-10 h-10 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary">
                <Icon name="flag" className="text-[24px]" />
              </span>
              <span className="font-label-eyebrow text-label-eyebrow text-text-secondary-dark tracking-widest uppercase">
                Foundational Commitment
              </span>
            </div>
            <div className="flex flex-col gap-space-xs">
              <h3 className="font-headline text-headline-md text-text-primary-dark">
                Our Mission
              </h3>
              <p className="font-body-md text-body-md text-text-secondary-dark leading-relaxed">
                To simplify complex business challenges through thoughtful
                engineering, innovative software, and intelligent automation.
              </p>
            </div>
            <div className="pt-2 flex items-center gap-2 text-primary font-label-sm text-label-sm">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-primary"
              />
              Pragmatic Engineering • Zero Friction
            </div>
          </div>

          <div className="relative p-space-lg rounded-xl bg-surface-canvas border border-border-light flex flex-col gap-space-md shadow-sm hover:border-primary-container/40 transition-all">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Icon name="visibility" className="text-[24px]" />
              </span>
              <span className="font-label-eyebrow text-label-eyebrow text-text-secondary-dark tracking-widest uppercase">
                Long-Term Horizon
              </span>
            </div>
            <div className="flex flex-col gap-space-xs">
              <h3 className="font-headline text-headline-md text-text-primary-dark">
                Our Vision
              </h3>
              <p className="font-body-md text-body-md text-text-secondary-dark leading-relaxed">
                To build a globally recognized ecosystem of connected software
                products that empower businesses and transform everyday
                operations.
              </p>
            </div>
            <div className="pt-2 flex items-center gap-2 text-primary font-label-sm text-label-sm">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-primary"
              />
              Interoperable Cloud Ecosystem
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

AboutWhoWeAre.displayName = "AboutWhoWeAre";
