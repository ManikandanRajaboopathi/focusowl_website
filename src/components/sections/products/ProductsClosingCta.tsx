import Link from "next/link";
import { routes } from "@/lib/site";

/**
 * Closing CTA — dark navy accent container (export §5).
 * Export `href="#newsletter"` mapped to /contact (functional CTA; no newsletter route planned).
 */
export function ProductsClosingCta() {
  return (
    <section className="relative w-full py-16 bg-surface-canvas">
      <div className="max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin">
        <div className="relative rounded-3xl bg-surface-dark-base overflow-hidden px-8 py-14 md:px-16 md:py-16 shadow-2xl">
          {/* Ambient Radial Glow Backing */}
          <div aria-hidden="true" className="absolute -right-24 -bottom-24 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="absolute -left-20 -top-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col items-start">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" aria-hidden="true" />
                <span className="text-label-eyebrow font-headline text-primary-fixed-dim uppercase tracking-wider">
                  JOIN THE NEXT GENERATION
                </span>
              </div>
              <h2 className="font-headline-xl text-headline-lg md:text-headline-xl text-on-primary tracking-tight mb-4">
                Discover What&apos;s Next with Focus Owl Tech.
              </h2>
              <p className="font-body-md text-body-md text-slate-300 max-w-xl leading-relaxed">
                We&apos;re building software products that make business simpler, smarter, and more connected. Partner with us as an early enterprise design tester.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full">
              <Link
                href={routes.contact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md shadow-lg shadow-primary-container/30 transition-all text-center"
              >
                <span>Let&apos;s Connect</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link
                href={routes.contact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-on-primary font-label-md transition-all text-center"
              >
                <span>Request Product Updates</span>
                <span className="material-symbols-outlined text-sm">mail</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

ProductsClosingCta.displayName = "ProductsClosingCta";
