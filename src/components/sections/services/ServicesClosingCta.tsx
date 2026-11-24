import Link from "next/link";
import { routes } from "@/lib/site";
import { Icon } from "@/components/ui";

/**
 * Closing CTA (`#closing-cta`).
 * Export `href="#"` links map to /contact (real form lives there).
 */
export function ServicesClosingCta() {
  return (
    <section
      id="closing-cta"
      className="w-full bg-surface-dark-base text-surface-pure py-space-xl lg:py-24 relative overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-container/20 via-transparent to-transparent pointer-events-none"
      />
      <div className="max-w-4xl mx-auto px-margin text-center relative z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-surface-dark-elevated text-primary-container shadow-xl mb-space-md">
          <Icon name="visibility" className="text-[32px]" />
        </div>

        <h2 className="font-headline-hero text-headline-hero max-md:text-headline-hero-mobile text-surface-pure tracking-tight mb-space-sm">
          Have an Idea? Let&apos;s Engineer It Together.
        </h2>

        <p className="font-body-lg text-body-lg text-outline-variant max-w-2xl mx-auto mb-space-xl">
          Tell us about your business challenge, and let&apos;s explore the
          right technology solution tailored to your operational scale.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-space-md mb-space-xl">
          <Link
            href={routes.contact}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md text-label-md transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_24px_-4px_rgba(30,96,242,0.5)]"
          >
            <span>Start Your Project</span>
            <Icon name="arrow_forward" className="ml-2 text-[20px]" />
          </Link>
          <Link
            href={routes.contact}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-lg bg-surface-dark-elevated text-surface-pure hover:bg-surface-dark-elevated/70 font-label-md text-label-md transition-all shadow-sm"
          >
            <Icon name="chat_bubble_outline" className="mr-2 text-[20px]" />
            <span>Contact Us</span>
          </Link>
        </div>

        <div className="pt-space-md border-t border-border-dark flex flex-wrap items-center justify-center gap-space-md text-outline font-label-sm text-label-sm">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-primary-container"
            />
            <span>Architecture-First Discovery</span>
          </div>
          <div aria-hidden="true" className="hidden sm:block text-outline-variant">
            •
          </div>
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-primary-container"
            />
            <span>Zero-Bloat Engineering</span>
          </div>
          <div aria-hidden="true" className="hidden sm:block text-outline-variant">
            •
          </div>
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-primary-container"
            />
            <span>Enterprise Confidentiality</span>
          </div>
        </div>
      </div>
    </section>
  );
}

ServicesClosingCta.displayName = "ServicesClosingCta";
