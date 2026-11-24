import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/site";

/**
 * Hero — export focus_owl_tech_products_ecosystem/code.html §1.
 * Animated glassmorphic "Focus Owl Core" ecosystem topology (SVG + stream lines).
 * CTAs: "View Flagship (Day2Do)" → /products/day2do; "Future Pipeline" → #upcoming-pipeline.
 */
export function ProductsHero() {
  return (
    <section className="relative w-full overflow-hidden bg-surface-canvas py-16 md:py-24">
      {/* Subtle Electric Azure Aura Gradient Backing */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[500px] bg-gradient-to-b from-primary-container/10 via-primary/5 to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-24 w-96 h-96 bg-secondary-container/30 rounded-full blur-3xl pointer-events-none"
      />
      <div className="relative max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin">
        {/* Breadcrumb and Context Header Indicator */}
        <div className="flex items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-pure text-primary font-headline-sm text-label-eyebrow tracking-widest uppercase shadow-sm">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-primary-container animate-ping"
            />
            Our Product Ecosystem
          </span>
          <span className="hidden sm:inline-block text-outline-variant font-label-sm">/</span>
          <span className="hidden sm:inline-block text-secondary font-label-sm">
            Precision Engineering for Enterprise Operations
          </span>
        </div>

        {/* Split Grid: Strategic Copy & Animated Ecosystem Topology */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h1 className="font-headline-hero text-headline-xl md:text-headline-hero text-text-primary-dark tracking-tight leading-[1.12] mb-6">
              Innovative Products. <br />
              <span className="bg-gradient-to-r from-primary via-primary-container to-brand-azure-hover bg-clip-text text-transparent">
                Smarter Businesses.
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-text-secondary-dark mb-8 max-w-xl leading-relaxed">
              At Focus Owl Tech, we&apos;re building a growing ecosystem of
              digital products designed to simplify business operations,
              enhance productivity, and empower organizations through
              high-performance engineering.
            </p>
            {/* Core Metric Highlight Strip */}
            <div className="w-full grid grid-cols-3 gap-4 p-4 rounded-xl bg-surface-pure shadow-sm mb-8">
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-primary font-bold">Connected</span>
                  <span className="font-label-sm text-label-sm text-secondary">Product Ecosystem</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-text-primary-dark font-bold">Lean</span>
                  <span className="font-label-sm text-label-sm text-secondary">Product Engineering</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-primary-container font-bold">Modular</span>
                  <span className="font-label-sm text-label-sm text-secondary">SaaS Architecture</span>
                </div>
            </div>
            {/* Direct Navigation Anchors */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={routes.day2do}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md shadow-lg shadow-primary-container/25 transition-all hover:-translate-y-0.5"
              >
                <span>View Flagship (Day2Do)</span>
                <span className="material-symbols-outlined text-sm">arrow_downward</span>
              </Link>
              <Link
                href="#upcoming-pipeline"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-pure hover:bg-surface-container text-text-primary-dark font-label-md shadow-sm transition-all"
              >
                <span>Future Pipeline</span>
                <span className="material-symbols-outlined text-sm">science</span>
              </Link>
            </div>
          </div>

          {/* Hero Right Column: Animated Glassmorphic Ecosystem Topology */}
          <div className="lg:col-span-6 relative perspective-container">
            <div className="relative w-full aspect-square max-w-[520px] mx-auto p-6 flex items-center justify-center">
              {/* Animated SVG Connected Grid Streams */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" fill="none" viewBox="0 0 500 500">
                {/* Concentric Range Bands */}
                <circle className="text-secondary-container/40" cx="250" cy="250" r="210" stroke="currentColor" strokeDasharray="4 6" strokeWidth="1.5" />
                <circle className="text-primary-container/20" cx="250" cy="250" r="130" stroke="currentColor" strokeWidth="1.5" />
                {/* Dynamic Data Lines Connecting Core to Nodes */}
                {/* Line to Top Right: Day2Do */}
                <path className="text-primary-container stream-line" d="M 250 250 L 380 120" stroke="currentColor" strokeWidth="2.5" />
                {/* Line to Bottom Right: Business Management Software */}
                <path className="text-tertiary stream-line-rev" d="M 250 250 L 380 370" stroke="currentColor" strokeWidth="2" />
                {/* Line to Bottom Left: Future Innovations / AI Engine */}
                <path className="text-secondary stream-line" d="M 250 250 L 120 370" stroke="currentColor" strokeWidth="2" />
                {/* Line to Top Left: Autonomic Platform Mesh */}
                <path className="text-primary stream-line-rev" d="M 250 250 L 120 130" stroke="currentColor" strokeWidth="2" />
              </svg>
              {/* Center Core Node: Focus Owl Core Engine */}
              <div className="relative z-20 flex flex-col items-center justify-center w-36 h-36 rounded-full bg-surface-pure shadow-xl animate-core-breathe p-3">
                <div className="w-16 h-16 rounded-2xl bg-surface-canvas flex items-center justify-center p-2 mb-1 shadow-inner">
                  <Image
                    src="/images/focus-owl-tech-logo.jpg"
                    alt="Focus Owl Core Hub"
                    width={512}
                    height={512}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-headline-sm text-[12px] font-bold text-text-primary-dark">Focus Owl Core</span>
                <span className="text-[9px] uppercase font-bold text-primary-container tracking-wider">Engine Node</span>
              </div>
              {/* Satellite Node 1: Day2Do (Flagship - Top Right) */}
              <div className="absolute top-6 right-6 z-20 animate-float-slow">
                <Link
                  href={routes.day2do}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-surface-pure shadow-lg hover:shadow-xl transition-all hover:scale-105 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-surface-dark-base p-1.5 flex items-center justify-center">
                    <Image
                      src="/images/day2do-logo.jpg"
                      alt="Day2Do Flagship Logo"
                      width={512}
                      height={341}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col text-left pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-headline-md text-sm font-bold text-text-primary-dark group-hover:text-primary-container transition-colors">Day2Do</span>
                      <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] text-secondary font-medium">Marketing SaaS</span>
                  </div>
                </Link>
              </div>
              {/* Satellite Node 2: Business Management Software (Bottom Right) */}
              <div className="absolute bottom-6 right-4 z-20 animate-float-med">
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-surface-pure shadow-md">
                  <div className="w-11 h-11 rounded-xl bg-secondary-container/40 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">account_tree</span>
                  </div>
                  <div className="flex flex-col text-left pr-2">
                    <span className="font-headline-sm text-xs font-bold text-text-primary-dark">BMS Solution</span>
                    <span className="text-[10px] text-primary font-semibold uppercase tracking-wider">In Planning</span>
                  </div>
                </div>
              </div>
              {/* Satellite Node 3: Future Innovations (Bottom Left) */}
              <div className="absolute bottom-6 left-4 z-20 animate-float-fast">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-pure shadow-md">
                  <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-text-secondary-dark">
                    <span className="material-symbols-outlined text-2xl">neurology</span>
                  </div>
                  <div className="flex flex-col text-left pr-2">
                    <span className="font-headline-sm text-xs font-bold text-text-primary-dark">AI Automation</span>
                    <span className="text-[10px] text-secondary font-semibold uppercase tracking-wider">R&amp;D Lab</span>
                  </div>
                </div>
              </div>
              {/* Satellite Node 4: Autonomic Mesh (Top Left) */}
              <div className="absolute top-8 left-6 z-20 animate-float-slow">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-pure shadow-md">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-xl">hub</span>
                  </div>
                  <div className="flex flex-col text-left pr-2">
                    <span className="font-headline-sm text-xs font-bold text-text-primary-dark">Data Mesh</span>
                    <span className="text-[10px] text-outline font-medium">Enterprise Cloud</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Category Filter / Anchor Bar */}
        <div className="mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="filter-pill px-4 py-2 rounded-full font-label-md text-label-sm font-semibold bg-primary-container text-on-primary shadow-md">
              All Solutions
            </span>
            <span className="filter-pill px-4 py-2 rounded-full font-label-md text-label-sm font-semibold bg-surface-pure text-secondary shadow-sm hover:text-on-surface">
              Flagship Platform
            </span>
            <span className="filter-pill px-4 py-2 rounded-full font-label-md text-label-sm font-semibold bg-surface-pure text-secondary shadow-sm hover:text-on-surface">
              Upcoming Concepts
            </span>
            <span className="filter-pill px-4 py-2 rounded-full font-label-md text-label-sm font-semibold bg-surface-pure text-secondary shadow-sm hover:text-on-surface">
              Product Philosophy
            </span>
          </div>
          <div className="flex items-center gap-3 text-secondary text-label-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary-container" aria-hidden="true" /> Day2Do Engine
            </span>
            <span className="text-outline-variant" aria-hidden="true">•</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" /> Modular Architecture
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

ProductsHero.displayName = "ProductsHero";
