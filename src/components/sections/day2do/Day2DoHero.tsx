import Image from "next/image";
import Link from "next/link";
import { Container, Icon } from "@/components/ui";

/**
 * Day2Do hero — export focus_owl_tech_day2do_product/code.html §1.
 * Family A (a-classic); CTAs → `#early-adopter` and `#architecture` anchors.
 * Refinements (Phase 4.6 Day2Do visual review): pill label updated
 * ("In Development · Early Access Interest"); unsupported operational claims
 * ("autonomous architecture", quantitative metrics) neutralized.
 */
export function Day2DoHero() {
  return (
    <section className="relative w-full bg-surface overflow-hidden">
      {/* Subtle Ambient Glow Element */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[980px] h-[340px] bg-gradient-to-b from-primary-fixed/35 via-primary/5 to-transparent blur-3xl pointer-events-none rounded-full"
      />
      <Container className="relative pt-space-xl pb-space-xl">
        {/* Breadcrumb / Eyebrow Row */}
        <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-lg">
          <div className="flex items-center gap-space-xs font-label-eyebrow text-label-eyebrow uppercase tracking-wider text-text-secondary-dark">
            <span className="text-primary">Focus Owl Tech</span>
            <span aria-hidden="true">{"//"}</span>
            <span>Products</span>
            <span aria-hidden="true">/</span>
            <span className="text-primary font-semibold">Day2Do</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm shadow-sm">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            In Development · Early Access Interest
          </div>
        </div>

        {/* Hero Grid: Brand Lockup & Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center mb-space-xl">
          {/* Hero Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            {/* Authentic Logo Lockup Container */}
            <div className="inline-flex items-center self-start p-space-sm rounded-xl bg-surface-pure shadow-sm mb-space-xs">
              <Image
                src="/images/day2do-logo.jpg"
                alt="Day2Do Logo - Marketing, Made Simple"
                width={512}
                height={341}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>
            <h1 className="font-headline-hero text-headline-hero text-text-primary-dark tracking-tight max-w-2xl">
              One connected workspace for your daily marketing execution.
            </h1>
            <p className="font-body-lg text-body-lg text-text-secondary-dark max-w-xl leading-relaxed">
              Day2Do unites campaign planning, cross-team approvals, and multi-channel publishing into a single, clutter-free environment. Designed to eliminate tool fragmentation and give modern marketing teams a connected, central workspace.
            </p>
            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <Link
                href="#early-adopter"
                className="inline-flex items-center justify-center px-space-lg py-3 rounded-lg bg-primary-container hover:bg-brand-azure-hover text-on-primary font-label-md text-label-md transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_20px_-4px_rgba(30,96,242,0.4)]"
              >
                <span>Join the Early Adopter List</span>
                <Icon name="arrow_forward" className="ml-2 text-[18px]" />
              </Link>
              <Link
                href="#architecture"
                className="inline-flex items-center justify-center px-space-md py-3 rounded-lg bg-surface-pure hover:bg-surface-container text-on-surface font-label-md text-label-md shadow-sm transition-all"
              >
                <Icon name="verified_user" className="mr-2 text-[18px] text-primary" />
                <span>View Architecture &amp; Security</span>
              </Link>
            </div>
            {/* Trust badges (qualitative only) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-space-sm font-label-sm text-label-sm text-text-secondary-dark">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="bolt" className="text-primary" />
                Streamlined Product Flow
              </span>
              <span className="text-outline-variant font-light" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="lock_clock" className="text-primary" />
                Enterprise Permission Gates
              </span>
              <span className="text-outline-variant font-light" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="sync_saved_locally" className="text-primary" />
                Connected Workspace
              </span>
            </div>
          </div>

          {/* Hero Graphic Right: Key Visualizer Metrics Summary */}
          <div className="lg:col-span-5 flex flex-col gap-space-sm">
            <div className="p-space-lg rounded-xl bg-surface-pure shadow-md flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="font-label-eyebrow text-label-eyebrow uppercase text-text-secondary-dark">Campaign Throughput</span>
                </div>
              </div>
              <div className="flex items-baseline gap-space-xs">
                <span className="font-headline-xl text-headline-xl text-text-primary-dark tracking-tight">Connected Campaign Workflows</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                <div className="p-2 rounded-lg bg-surface-canvas">
                  <p className="font-label-eyebrow text-label-eyebrow uppercase text-text-secondary-dark">Active Pipelines</p>
                  <p className="font-headline-sm text-headline-sm text-text-primary-dark">Ongoing</p>
                </div>
                <div className="p-2 rounded-lg bg-surface-canvas">
                  <p className="font-label-eyebrow text-label-eyebrow uppercase text-text-secondary-dark">Avg Review</p>
                  <p className="font-headline-sm text-headline-sm text-text-primary-dark">Timely</p>
                </div>
                <div className="p-2 rounded-lg bg-surface-canvas">
                  <p className="font-label-eyebrow text-label-eyebrow uppercase text-text-secondary-dark">Synced Channels</p>
                  <p className="font-headline-sm text-headline-sm text-text-primary-dark">Integrated</p>
                </div>
              </div>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Icon name="lightbulb" className="text-[22px]" />
                </div>
                <div>
                  <p className="font-label-md text-label-md font-semibold text-text-primary-dark">Connected Workspace</p>
                  <p className="font-body-sm text-body-sm text-text-secondary-dark">Cloud asset propagation aligned to your teams.</p>
                </div>
              </div>
              <Icon name="check_circle" className="text-primary" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

Day2DoHero.displayName = "Day2DoHero";
