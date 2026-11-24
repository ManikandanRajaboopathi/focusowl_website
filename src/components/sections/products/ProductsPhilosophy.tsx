/**
 * Product philosophy pillars (export §4, "Built to Solve. Designed to Scale.").
 */
export function ProductsPhilosophy() {
  const pillars = [
    {
      icon: "target",
      title: "Business-Centric Innovation",
      description:
        "Engineered around concrete operational challenges, removing friction rather than adding software bloat or unnecessary feature sprawl.",
      tag: "PRINCIPLE // 01",
    },
    {
      icon: "layers",
      title: "Scalable Architecture",
      description:
        "Built on resilient, multi-tenant cloud foundations designed to scale effortlessly from agile teams to complex enterprise deployments.",
      tag: "PRINCIPLE // 02",
    },
    {
      icon: "touch_app",
      title: "Seamless User Experience",
      description:
        "Intuitive, cohesive interaction design that reduces cognitive load and accelerates organizational adoption across every department.",
      tag: "PRINCIPLE // 03",
    },
    {
      icon: "sync_alt",
      title: "Connected Ecosystem",
      description:
        "Interoperable software where data, identity, and workflows synchronize continuously across the entire Focus Owl enterprise suite.",
      tag: "PRINCIPLE // 04",
    },
  ];

  return (
    <section className="relative w-full py-20 bg-surface-pure" id="product-philosophy">
      <div className="max-w-[1280px] xl:max-w-[1440px] mx-auto px-4 md:px-margin">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-label-eyebrow font-headline uppercase font-bold text-primary tracking-widest block mb-2">
            FOUNDATIONAL PRINCIPLES
          </span>
          <h2 className="font-headline-xl text-headline-lg md:text-headline-xl text-text-primary-dark tracking-tight mb-4">
            Built to Solve. Designed to Scale.
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            Every tool engineered at Focus Owl Tech adheres to strict product architecture standards to maximize business momentum.
          </p>
        </div>
        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.tag}
              className="p-6 rounded-2xl bg-surface-canvas hover:bg-surface-container-low transition-all duration-300 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-container/10 text-primary-container flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
                </div>
                <h3 className="font-headline-md text-headline-sm text-text-primary-dark mb-2">{pillar.title}</h3>
                <p className="font-body-sm text-body-sm text-text-secondary-dark leading-relaxed">{pillar.description}</p>
              </div>
              <span className="text-[11px] font-mono text-primary font-semibold mt-6 block">{pillar.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

ProductsPhilosophy.displayName = "ProductsPhilosophy";
