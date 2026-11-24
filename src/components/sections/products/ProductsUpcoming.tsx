/**
 * Upcoming products / R&D roadmap (export §3, "ENGINEERING HORIZON // R&D ROADMAP").
 * Distinguishes upcoming/conceptual products — not flagship.
 */
export function ProductsUpcoming() {
  return (
    <section className="relative w-full py-20 bg-surface-canvas" id="upcoming-pipeline">
      <div className="max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-label-eyebrow font-headline uppercase font-bold text-primary tracking-widest block mb-2">
            ENGINEERING HORIZON // R&D ROADMAP
          </span>
          <h2 className="font-headline-xl text-headline-lg md:text-headline-xl text-text-primary-dark tracking-tight mb-3">
            More Innovations on the Horizon
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            Purpose-built business software currently advancing through architecture, R&D, and engineering phases.
          </p>
        </div>

        {/* Upcoming Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product 1: Business Management Software (BMS) */}
          <div className="flex flex-col justify-between p-8 rounded-2xl bg-surface-pure shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl">corporate_fare</span>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-secondary-container/60 text-secondary font-label-sm text-xs font-semibold">
                  Concept / Planned
                </span>
              </div>
              <h3 className="font-headline-lg text-headline-md text-text-primary-dark mb-3">
                Business Management Software (BMS)
              </h3>
              <p className="font-body-md text-body-md text-text-secondary-dark mb-6 leading-relaxed">
                A planned business software solution focused on simplifying and connecting everyday business operations across dynamic teams.
              </p>
              {/* Focus Areas */}
              <div className="space-y-3 mb-8">
                <span className="font-headline-sm text-xs font-bold uppercase tracking-wider text-text-primary-dark block">Strategic Focus Areas:</span>
                <ul className="space-y-2.5 font-body-sm text-body-sm text-secondary">
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-lg mt-0.5">check_circle</span>
                    <span>Unified operational workflows that eliminate departmental fragmentation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-lg mt-0.5">check_circle</span>
                    <span>Automated resource coordination and scheduling algorithms</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary text-lg mt-0.5">check_circle</span>
                    <span>Cross-departmental operational transparency and KPI aggregation</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Architecture Phase Indicator */}
            <div className="p-4 rounded-xl bg-surface-canvas flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-outline tracking-wider">Architecture Phase</span>
                <span className="font-headline-sm text-xs font-bold text-text-primary-dark">Early Architecture &amp; Schema Modeling</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
                <span className="w-2.5 h-2.5 rounded-full bg-surface-container-high" />
                <span className="w-2.5 h-2.5 rounded-full bg-surface-container-high" />
              </div>
            </div>
          </div>

          {/* Product 2: Future Innovations */}
          <div className="flex flex-col justify-between p-8 rounded-2xl bg-surface-pure shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-primary-container/10 text-primary font-label-sm text-xs font-semibold">
                  Coming in the Future
                </span>
              </div>
              <h3 className="font-headline-lg text-headline-md text-text-primary-dark mb-3">
                Future Innovations &amp; AI Fabric
              </h3>
              <p className="font-body-md text-body-md text-text-secondary-dark mb-6 leading-relaxed">
                More intelligent business applications and SaaS solutions are part of our long-term product vision to empower autonomic enterprises.
              </p>
              {/* Focus Areas */}
              <div className="space-y-3 mb-8">
                <span className="font-headline-sm text-xs font-bold uppercase tracking-wider text-text-primary-dark block">Strategic Focus Areas:</span>
                <ul className="space-y-2.5 font-body-sm text-body-sm text-secondary">
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary-container text-lg mt-0.5">check_circle</span>
                    <span>Autonomic data fabric connecting disparate third-party enterprise tools</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary-container text-lg mt-0.5">check_circle</span>
                    <span>Enterprise governance AI and proactive anomaly resolution</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-primary-container text-lg mt-0.5">check_circle</span>
                    <span>Seamless multi-tenant cloud sync with zero-knowledge verification</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Architecture Phase Indicator */}
            <div className="p-4 rounded-xl bg-surface-canvas flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-outline tracking-wider">Architecture Phase</span>
                <span className="font-headline-sm text-xs font-bold text-text-primary-dark">R&D Exploration</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-surface-container-high" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

ProductsUpcoming.displayName = "ProductsUpcoming";
