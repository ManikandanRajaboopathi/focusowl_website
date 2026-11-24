import Link from "next/link";
import { routes } from "@/lib/site";
import { Icon } from "@/components/ui";

/**
 * Closing CTA (export §7).
 * SOC2 trust badge removed (unverified claim); neutral principles kept.
 * Export `href="#"` CTAs map to real routes.
 */
export function AboutClosingCta() {
  return (
    <section
      id="closing-cta"
      className="w-full bg-surface-dark-base relative py-space-xl overflow-hidden text-surface-pure scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_center,rgba(30,96,242,0.18),transparent_70%)] pointer-events-none"
      />
      <div className="max-w-5xl mx-auto px-margin relative z-10 text-center flex flex-col items-center gap-space-md">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-dark-elevated border border-border-dark">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-primary-container"
          />
          <span className="font-label-sm text-label-sm text-slate-300">
            Enterprise Engagement
          </span>
        </div>

        <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-surface-pure font-bold tracking-tight">
          Let&apos;s Build the Future Together.
        </h2>

        <p className="font-body-lg text-body-lg text-slate-300 max-w-2xl leading-relaxed">
          Whether you&apos;re looking for bespoke enterprise software engineering
          or want to explore our upcoming product ecosystem, we&apos;d love to
          connect.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-xs">
          <Link
            href={routes.contact}
            className="inline-flex items-center justify-center px-space-lg py-3 rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md text-label-md transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)]"
          >
            Start a Conversation
          </Link>
          <Link
            href={routes.products}
            className="inline-flex items-center justify-center px-space-lg py-3 rounded-lg bg-surface-dark-elevated hover:bg-slate-800 border border-border-dark text-surface-pure font-label-md text-label-md transition-colors"
          >
            Explore Our Products
          </Link>
        </div>

        <div className="pt-8 border-t border-border-dark flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-400 font-label-sm text-label-sm">
          <span className="flex items-center gap-1.5">
            <Icon
              name="verified_user"
              className="text-[16px] text-primary-container"
            />
            Enterprise-Ready Practices
          </span>
          <span aria-hidden="true" className="text-slate-600">
            •
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="lock" className="text-[16px] text-primary-container" />
            Zero-Trust Principles
          </span>
          <span aria-hidden="true" className="text-slate-600">
            •
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="gavel" className="text-[16px] text-primary-container" />
            Enterprise Security Standards
          </span>
        </div>
      </div>
    </section>
  );
}

AboutClosingCta.displayName = "AboutClosingCta";
