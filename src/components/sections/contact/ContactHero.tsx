import { Container, Icon } from "@/components/ui";

/**
 * Contact hero — light canvas, exponential-growth headline (export §1, LIGHT THEME).
 * Refinements (user visual approval — Phase 4.7): hero badges neutralized
 * ("Confidentiality Assured" → "Secure Communication Channels"; "Direct Senior
 * Engineer Access" → "Structured Engineering Engagement") per the
 * unverified-claims policy. Copy otherwise preserved from
 * `focus_owl_tech_contact_us/code.html` §1.
 */
const heroBadges = [
  { icon: "speed", label: "Rapid Architecture Discovery" },
  { icon: "verified_user", label: "Secure Communication Channels" },
  { icon: "engineering", label: "Structured Engineering Engagement" },
] as const;

export function ContactHero() {
  return (
    <section className="relative w-full overflow-hidden bg-surface-canvas pt-space-xl pb-space-xl">
      {/* Subtle Ambient Glow & Precision Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#1e60f2_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none"
      />
      <Container className="relative z-10">
        <div className="max-w-3xl flex flex-col gap-space-md">
          {/* Live Indicator Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-container-low shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="font-label-eyebrow text-label-eyebrow text-primary tracking-widest uppercase">
              LET&rsquo;S CONNECT
            </span>
          </div>

          {/* Hero Headline */}
          <h1 className="font-headline-hero text-headline-hero text-text-primary-dark tracking-tight leading-tight min-w-0">
            Let&rsquo;s Build Something{" "}
            <span className="bg-gradient-to-r from-primary to-brand-azure-hover bg-clip-text text-transparent">
              Extraordinary
            </span>{" "}
            Together.
          </h1>

          {/* Hero Subtitle */}
          <p className="font-body-lg text-body-lg text-text-secondary-dark leading-relaxed max-w-2xl min-w-0">
            Have a project in mind, a business challenge to solve, or an
            architectural vision worth exploring? We&rsquo;d love to hear from
            you. Partner directly with senior engineers dedicated to resilient,
            mission-critical systems.
          </p>

          {/* Rapid Reassurance Badges */}
          <div className="pt-space-sm flex flex-wrap items-center gap-space-md">
            {heroBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-container-lowest shadow-sm"
              >
                <Icon name={badge.icon} className="text-primary text-[20px]" />
                <span className="font-label-md text-label-md text-text-primary-dark font-medium">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

ContactHero.displayName = "ContactHero";
