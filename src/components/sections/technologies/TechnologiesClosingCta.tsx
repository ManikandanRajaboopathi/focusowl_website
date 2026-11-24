import Link from "next/link";
import { Container, Icon } from "@/components/ui";
import { routes } from "@/lib/site";

interface TrustIndicator {
  label: string;
}

const trustIndicators: TrustIndicator[] = [
  { label: "Architecture-First Discovery" },
  { label: "Zero-Bloat Engineering" },
  { label: "Enterprise Confidentiality" },
];

/**
 * Closing CTA (export focus_owl_tech_technologies/code.html §5).
 * Export `data-path` CTAs map to real routes: discuss-project → /contact, services → /services.
 */
export function TechnologiesClosingCta() {
  return (
    <section className="w-full py-20 bg-surface-dark-base text-surface-pure border-t border-border-dark relative">
      <Container className="relative z-10">
        <div className="max-w-4xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-surface-dark-elevated text-primary-fixed-dim flex items-center justify-center mx-auto mb-6 shadow-md">
            <Icon name="terminal" className="text-[28px]" />
          </div>
          <h2 className="font-headline-xl text-headline-xl font-bold tracking-tight text-surface-pure mb-4">
            Have a Technical Challenge? Let&apos;s Solve It.
          </h2>
          <p className="font-body-lg text-body-lg text-surface-dim max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether architecting a new SaaS platform from scratch or
            modernizing complex enterprise systems, our engineering team is
            ready to inspect your architecture.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href={routes.contact}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-gradient-to-r from-brand-azure-hover to-primary-container text-on-primary font-label-md text-label-md shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(30,96,242,0.6)] transition-all"
            >
              <span>Discuss Your Project</span>
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
            <Link
              href={routes.services}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-surface-dark-elevated text-surface-pure font-label-md text-label-md hover:bg-surface-container-highest/20 transition-all"
            >
              <span>View Services</span>
              <Icon name="explore" className="text-[18px]" />
            </Link>
          </div>
          {/* Trust Indicators */}
          <div className="pt-8 border-t border-border-dark flex flex-wrap items-center justify-center gap-6 sm:gap-10 font-label-sm text-label-sm text-outline-variant font-medium">
            {trustIndicators.map((item) => (
              <span key={item.label} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-primary-container"
                />
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

TechnologiesClosingCta.displayName = "TechnologiesClosingCta";
