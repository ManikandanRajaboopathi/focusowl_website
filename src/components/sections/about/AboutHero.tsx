import { Container, Icon } from "@/components/ui";

const capabilities = [
  { icon: "terminal", label: "Custom Engineering" },
  { icon: "layers", label: "SaaS Product Labs" },
  { icon: "psychology", label: "Intelligent Systems" },
] as const;

/** About hero — light canvas, architectural schematic (export §1). */
export function AboutHero() {
  return (
    <section className="relative w-full bg-surface-canvas overflow-hidden pt-space-xl pb-24 border-b border-border-light">
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[760px] h-[340px] bg-gradient-to-b from-primary/10 via-primary-container/5 to-transparent blur-3xl pointer-events-none rounded-full"
      />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-surface-container border border-border-light shadow-sm">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-primary-container animate-pulse"
              />
              <span className="font-label-eyebrow text-label-eyebrow text-primary tracking-widest uppercase">
                About Focus Owl Tech // Purpose &amp; Engineering
              </span>
            </div>

            <h1 className="font-headline-hero text-headline-hero max-md:text-headline-hero-mobile text-text-primary-dark tracking-tight leading-none">
              Driven by Focus.
              <br />
              <span className="bg-gradient-to-r from-primary via-primary-container to-brand-azure-hover bg-clip-text text-transparent">
                Powered by Innovation.
              </span>
            </h1>

            <p className="font-body-lg text-body-lg text-text-secondary-dark max-w-2xl">
              Focus Owl Tech is an emerging technology company building scalable
              digital solutions and innovative software products that help
              businesses operate smarter and grow.
            </p>

            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              {capabilities.map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-pure border border-border-light shadow-sm"
                >
                  <Icon name={item.icon} className="text-primary text-[18px]" />
                  <span className="font-label-md text-label-md text-on-surface">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative w-full rounded-2xl bg-surface-pure border border-border-light p-6 shadow-xl overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,#F1F5F9_1px,transparent_1px),linear-gradient(to_bottom,#F1F5F9_1px,transparent_1px)] bg-[size:20px_20px] opacity-70"
              />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-border-light">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full bg-emerald-500"
                    />
                    <span className="font-label-eyebrow text-label-eyebrow text-text-secondary-dark tracking-wider uppercase">
                      Architectural Topology
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary font-mono">
                    v2.4-STABLE
                  </span>
                </div>

                <div className="w-full py-2">
                  <svg
                    aria-hidden="true"
                    className="w-full h-auto text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 420 180"
                  >
                    <path
                      className="opacity-40"
                      d="M 60 90 L 160 50 M 60 90 L 160 130 M 160 50 L 260 90 M 160 130 L 260 90 M 260 90 L 360 90"
                      strokeDasharray="4 4"
                      strokeWidth="1.5"
                    />
                    <circle
                      className="fill-surface-pure stroke-primary"
                      cx="60"
                      cy="90"
                      r="24"
                      strokeWidth="2"
                    />
                    <circle
                      className="fill-primary-container/20 stroke-primary"
                      cx="60"
                      cy="90"
                      r="10"
                      strokeWidth="1.5"
                    />
                    <rect
                      className="fill-surface-pure stroke-border-light"
                      height="36"
                      rx="8"
                      strokeWidth="2"
                      width="50"
                      x="135"
                      y="32"
                    />
                    <circle className="fill-primary" cx="160" cy="50" r="6" />
                    <rect
                      className="fill-surface-pure stroke-border-light"
                      height="36"
                      rx="8"
                      strokeWidth="2"
                      width="50"
                      x="135"
                      y="112"
                    />
                    <circle
                      className="fill-primary-container"
                      cx="160"
                      cy="130"
                      r="6"
                    />
                    <circle
                      className="fill-surface-canvas stroke-primary"
                      cx="260"
                      cy="90"
                      r="32"
                      strokeWidth="2"
                    />
                    <circle
                      className="fill-primary/10 stroke-primary-container"
                      cx="260"
                      cy="90"
                      r="20"
                      strokeWidth="1.5"
                    />
                    <circle className="fill-primary" cx="260" cy="90" r="7" />
                    <circle
                      className="fill-surface-pure stroke-border-light"
                      cx="360"
                      cy="90"
                      r="22"
                      strokeWidth="2"
                    />
                    <path
                      className="text-primary-container"
                      d="M 353 90 L 367 90 M 360 83 L 360 97"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-surface-canvas border border-border-light flex flex-col gap-1">
                    <span className="font-label-eyebrow text-[10px] text-text-secondary-dark uppercase tracking-wider">
                      Engine Protocol
                    </span>
                    <span className="font-label-md text-label-md text-text-primary-dark font-medium">
                      Dual-Track Core
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-canvas border border-border-light flex flex-col gap-1">
                    <span className="font-label-eyebrow text-[10px] text-text-secondary-dark uppercase tracking-wider">
                      Operational Target
                    </span>
                    <span className="font-label-md text-label-md text-text-primary-dark font-medium">
                      Enterprise SaaS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

AboutHero.displayName = "AboutHero";
