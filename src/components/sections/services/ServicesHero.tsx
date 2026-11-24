import Link from "next/link";
import { Container, Icon } from "@/components/ui";

/**
 * Services hero — Family A classic.
 * Architecture schematic SVG is decorative (aria-hidden).
 * Unverified SLA / latency / mTLS metrics removed per plan.
 */
export function ServicesHero() {
  return (
    <section className="relative w-full bg-surface-canvas overflow-hidden py-space-xl lg:py-24">
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 -right-48 w-[32rem] h-[32rem] rounded-full bg-tertiary-fixed/25 blur-3xl pointer-events-none"
      />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low shadow-sm mb-space-md">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-primary-container animate-pulse"
              />
              <span className="font-label-eyebrow text-label-eyebrow uppercase text-primary tracking-widest">
                Our Expertise
              </span>
            </div>

            <h1 className="font-headline-hero text-headline-hero max-md:text-headline-hero-mobile text-text-primary-dark tracking-tight mb-space-md">
              Engineering Digital Solutions That Drive{" "}
              <span className="text-primary-container">
                Business Forward.
              </span>
            </h1>

            <p className="font-body-lg text-body-lg text-text-secondary-dark max-w-2xl mb-space-xl">
              From custom applications to scalable SaaS platforms, Focus Owl
              Tech transforms complex business requirements into reliable,
              intelligent, and future-ready software solutions.
            </p>

            <div className="flex flex-wrap items-center gap-space-md w-full sm:w-auto">
              <Link
                href="#closing-cta"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md text-label-md transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_24px_-4px_rgba(30,96,242,0.4)]"
              >
                <span>Discuss Your Project</span>
                <Icon name="arrow_forward" className="ml-2 text-[18px]" />
              </Link>
              <Link
                href="#core-services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-surface-pure text-text-primary-dark hover:text-primary-container font-label-md text-label-md transition-all shadow-sm hover:shadow-md"
              >
                <Icon name="terminal" className="mr-2 text-[18px]" />
                <span>Explore Our Expertise</span>
              </Link>
            </div>

            <div className="mt-space-xl pt-space-lg flex flex-wrap items-center gap-space-lg text-text-secondary-dark font-label-sm text-label-sm">
              <div className="flex items-center gap-2">
                <Icon
                  name="verified"
                  className="text-primary-container text-[18px]"
                />
                <span>Zero-Debt Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon
                  name="sync_alt"
                  className="text-primary-container text-[18px]"
                />
                <span>Full-Cycle CI/CD Pipelines</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon
                  name="security"
                  className="text-primary-container text-[18px]"
                />
                <span>Enterprise Grade Security</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-space-lg lg:mt-0">
            <div className="relative w-full rounded-xl bg-surface-pure shadow-xl p-space-lg">
              <div className="flex items-center justify-between pb-space-sm mb-space-md bg-surface-container-low rounded-lg p-2.5">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-error"
                  />
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-secondary-fixed"
                  />
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-primary-container"
                  />
                  <span className="font-label-eyebrow text-label-eyebrow text-text-secondary-dark ml-2 uppercase">
                    Focus Owl Tech • Core Pipeline
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-primary-container font-semibold">
                  ACTIVE
                </span>
              </div>

              <div className="relative py-2">
                <svg
                  aria-hidden="true"
                  className="w-full h-auto text-primary-container"
                  fill="none"
                  viewBox="0 0 420 320"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <path
                    d="M 60 70 L 210 70 L 210 160"
                    stroke="currentColor"
                    strokeDasharray="4 4"
                    strokeOpacity="0.3"
                    strokeWidth="2"
                  />
                  <path
                    d="M 360 70 L 210 70"
                    stroke="currentColor"
                    strokeDasharray="4 4"
                    strokeOpacity="0.3"
                    strokeWidth="2"
                  />
                  <path
                    d="M 210 160 L 210 250"
                    stroke="currentColor"
                    strokeOpacity="0.4"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 210 250 L 90 250"
                    stroke="currentColor"
                    strokeDasharray="4 4"
                    strokeOpacity="0.3"
                    strokeWidth="2"
                  />
                  <path
                    d="M 210 250 L 330 250"
                    stroke="currentColor"
                    strokeDasharray="4 4"
                    strokeOpacity="0.3"
                    strokeWidth="2"
                  />

                  <g>
                    <rect
                      className="fill-surface-container-lowest"
                      filter="drop-shadow(0 2px 4px rgba(0,0,0,0.04))"
                      height="50"
                      rx="8"
                      width="100"
                      x="20"
                      y="45"
                    />
                    <circle
                      className="fill-primary-container"
                      cx="36"
                      cy="70"
                      r="5"
                    />
                    <text
                      fill="#090E1C"
                      fontSize="10"
                      fontWeight="700"
                      x="50"
                      y="66"
                    >
                      Client UI
                    </text>
                    <text fill="#475569" fontSize="9" x="50" y="80">
                      Next / PWA
                    </text>
                  </g>

                  <g>
                    <rect
                      className="fill-surface-container-lowest"
                      filter="drop-shadow(0 2px 4px rgba(0,0,0,0.04))"
                      height="50"
                      rx="8"
                      width="100"
                      x="300"
                      y="45"
                    />
                    <circle
                      className="fill-primary-container"
                      cx="316"
                      cy="70"
                      r="5"
                    />
                    <text
                      fill="#090E1C"
                      fontSize="10"
                      fontWeight="700"
                      x="330"
                      y="66"
                    >
                      Edge API
                    </text>
                    <text fill="#475569" fontSize="9" x="330" y="80">
                      Fast Gateway
                    </text>
                  </g>

                  <g>
                    <rect
                      className="fill-primary-container"
                      filter="drop-shadow(0 8px 16px rgba(30,96,242,0.3))"
                      height="60"
                      rx="10"
                      width="140"
                      x="140"
                      y="130"
                    />
                    <circle
                      cx="160"
                      cy="160"
                      fill="#FFFFFF"
                      fillOpacity="0.9"
                      r="7"
                    />
                    <text fill="#FFFFFF" fontSize="11" fontWeight="700" x="176" y="156">
                      Focus Owl Hub
                    </text>
                    <text fill="#ECEEFF" fontSize="10" x="176" y="172">
                      Event Router
                    </text>
                  </g>

                  <g>
                    <rect
                      className="fill-surface-container-lowest"
                      filter="drop-shadow(0 2px 4px rgba(0,0,0,0.04))"
                      height="52"
                      rx="8"
                      width="115"
                      x="30"
                      y="225"
                    />
                    <circle className="fill-primary" cx="48" cy="251" r="5" />
                    <text
                      fill="#090E1C"
                      fontSize="10"
                      fontWeight="700"
                      x="60"
                      y="247"
                    >
                      AI Agents
                    </text>
                    <text fill="#475569" fontSize="9" x="60" y="261">
                      Context &amp; RAG
                    </text>
                  </g>

                  <g>
                    <rect
                      className="fill-surface-container-lowest"
                      filter="drop-shadow(0 2px 4px rgba(0,0,0,0.04))"
                      height="52"
                      rx="8"
                      width="115"
                      x="275"
                      y="225"
                    />
                    <circle className="fill-primary" cx="293" cy="251" r="5" />
                    <text
                      fill="#090E1C"
                      fontSize="10"
                      fontWeight="700"
                      x="305"
                      y="247"
                    >
                      Data Mesh
                    </text>
                    <text fill="#475569" fontSize="9" x="305" y="261">
                      Postgres + Redis
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

ServicesHero.displayName = "ServicesHero";
