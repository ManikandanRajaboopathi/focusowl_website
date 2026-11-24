import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/site";
import { Container, Icon } from "@/components/ui";

const pipeline = [
  {
    id: "bms",
    badge: "Planned Concept // Architecture Phase",
    icon: "domain",
    title: "Business Management Software (BMS)",
    description:
      "A comprehensive operational management solution focused on eliminating departmental friction and streamlining daily resource coordination across distributed enterprise teams.",
    footer: "Core Schema Modeling Ongoing",
    footerIcon: "architecture",
  },
  {
    id: "ai-fabric",
    badge: "Planned Roadmap // Research Lab",
    icon: "neurology",
    title: "Future Innovations & AI Fabric",
    description:
      "Next-generation autonomous business software and cross-platform intelligence frameworks configured for automated compliance, intelligent routing, and predictive business decisions.",
    footer: "Adaptive Agent Modeling",
    footerIcon: "science",
  },
] as const;

/** Dark product ecosystem showcase — Day2Do + pipeline (export §4). */
export function AboutEcosystem() {
  return (
    <section className="w-full bg-surface-dark-base relative py-space-xl overflow-hidden text-surface-pure border-y border-border-dark">
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-primary-container/15 blur-[120px] pointer-events-none rounded-full"
      />
      <Container className="relative z-10 flex flex-col gap-space-xl">
        <div className="flex flex-col gap-space-xs max-w-3xl">
          <span className="font-label-eyebrow text-label-eyebrow text-primary-fixed-dim tracking-widest uppercase">
            Our Product Ecosystem
          </span>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-surface-pure tracking-tight">
            Proprietary Software Engineering
          </h2>
          <p className="font-body-md text-body-md text-slate-300">
            In parallel with bespoke client engineering, we incubate and develop
            autonomous SaaS products designed to solve operational bottlenecks
            at scale.
          </p>
        </div>

        <div className="relative w-full rounded-2xl bg-surface-dark-elevated border border-border-dark p-space-lg lg:p-space-xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary-container/30 text-primary-fixed-dim font-label-sm text-label-sm">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"
                  />
                  In Development // Featured Flagship
                </span>
                <span className="font-label-sm text-label-sm text-slate-400">
                  Multi-Tenant Cloud Suite
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-lg text-surface-pure font-bold tracking-tight">
                  Day2Do
                </h3>
                <p className="font-headline text-headline-sm text-primary-fixed-dim font-medium">
                  Marketing, Made Simple.
                </p>
              </div>

              <p className="font-body-md text-body-md text-slate-300 leading-relaxed max-w-xl">
                Our currently featured marketing management and automation SaaS
                product, unifying campaign planning, multi-tier approvals, and
                omnichannel scheduling into one seamless workspace.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-space-md">
                <Link
                  href={routes.day2do}
                  className="inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md text-label-md transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)]"
                >
                  <span>Explore Day2Do Platform</span>
                  <Icon name="arrow_forward" className="text-[18px]" />
                </Link>
                <span className="text-slate-400 font-label-sm text-label-sm">
                  Enterprise Early Access
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-xl bg-surface-pure shadow-inner">
              <Image
                src="/images/day2do-logo.jpg"
                alt="Day2Do - Marketing, Made Simple."
                width={280}
                height={186}
                className="max-w-[280px] w-full h-auto object-contain select-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {pipeline.map((item) => (
            <div
              key={item.id}
              className="p-space-lg rounded-xl bg-surface-dark-elevated border border-border-dark flex flex-col gap-space-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label-eyebrow text-label-eyebrow text-slate-400 uppercase tracking-wider">
                  {item.badge}
                </span>
                <span className="w-8 h-8 rounded-lg bg-surface-dark-base border border-border-dark flex items-center justify-center text-primary-container shrink-0">
                  <Icon name={item.icon} className="text-[20px]" />
                </span>
              </div>
              <h4 className="font-headline text-headline-sm text-surface-pure">
                {item.title}
              </h4>
              <p className="font-body-sm text-body-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>
              <div className="pt-2 flex items-center gap-2 text-slate-400 font-label-sm text-label-sm">
                <Icon name={item.footerIcon} className="text-[16px] text-primary-container" />
                {item.footer}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

AboutEcosystem.displayName = "AboutEcosystem";
