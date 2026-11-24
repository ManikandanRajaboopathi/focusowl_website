import Link from "next/link";
import { Container, Icon } from "@/components/ui";
import { routes } from "@/lib/site";
import { TechnologiesTopologyMap } from "./TechnologiesTopologyMap";

/**
 * Technologies hero — export focus_owl_tech_technologies/code.html §1.
 * Light canvas hero; CTAs map to the in-page stack section anchor and /contact.
 * Unverified claims (hero micro-metas: SLA %, latency, compliance) are not shipped.
 */
export function TechnologiesHero() {
  return (
    <section className="relative w-full py-16 md:py-24 bg-surface overflow-hidden">
      {/* Ambient architectural glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-10 w-72 h-72 bg-tertiary-container/5 rounded-full blur-2xl pointer-events-none"
      />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high shadow-sm mb-6">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-primary-container animate-ping"
              />
              <span className="font-label-eyebrow text-label-eyebrow text-secondary font-bold tracking-wider">
                Our Technology Expertise
              </span>
            </div>
            <h1 className="font-headline-hero text-headline-hero text-on-surface tracking-tight font-bold mb-6">
              Modern Technologies. <br />
              <span className="bg-gradient-to-r from-primary via-primary-container to-tertiary bg-clip-text text-transparent">
                Powerful Digital Experiences.
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-8 leading-relaxed">
              We combine proven enterprise technologies with modern engineering
              practices to build scalable, secure, and reliable digital solutions
              calibrated for mission-critical reliability.
            </p>
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Link
                href="#tech-stack"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-r from-brand-azure-hover to-primary-container text-on-primary font-label-md text-label-md shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(30,96,242,0.6)] transition-all"
              >
                <span>Explore Tech Stack</span>
                <Icon name="south" className="text-[18px]" />
              </Link>
              <Link
                href={routes.contact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-surface-pure text-on-surface font-label-md text-label-md shadow-sm hover:shadow-md hover:bg-surface-container-low transition-all"
              >
                <span>Discuss Your Architecture</span>
                <Icon name="tune" className="text-[18px]" />
              </Link>
            </div>
          </div>

          {/* Right — Topology Map (visual) */}
          <div className="lg:col-span-5 relative">
            <TechnologiesTopologyMap />
          </div>
        </div>
      </Container>
    </section>
  );
}

TechnologiesHero.displayName = "TechnologiesHero";
