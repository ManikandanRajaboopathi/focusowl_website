import Image from "next/image";
import { Container, Icon } from "@/components/ui";

interface PillarCheck {
  icon: string;
  text: string;
}

interface PillarChecks {
  items: PillarCheck[];
}

/** Pillared checks list used by each "Technology in Action" pillar. */
function PillarChecks({ items }: PillarChecks) {
  return (
    <div className="space-y-2.5 mb-6">
      {items.map((item) => (
        <div key={item.text} className="flex items-center gap-2 font-label-sm text-label-sm text-surface-canvas">
          <Icon name={item.icon} className="text-primary-fixed-dim text-[16px]" />
          {item.text}
        </div>
      ))}
    </div>
  );
}

/** Footer row with mono tech stack + trailing action icon (export pattern). */
function PillarFooter({
  stackClass,
  stackText,
  iconName,
}: {
  stackClass: string;
  stackText: string;
  iconName: string;
}) {
  return (
    <div className="pt-4 border-t border-border-dark flex items-center justify-between">
      <span className={`${stackClass} font-mono`}>{stackText}</span>
      <Icon name={iconName} className="text-primary-fixed-dim text-[18px]" />
    </div>
  );
}

const pillar1Checks: PillarCheck[] = [
  { icon: "check", text: "Custom ERP/CRM internal engines" },
  { icon: "check", text: "Complex role-based access governance" },
  { icon: "check", text: "Legacy modernization migrations" },
];

const pillar2Checks: PillarCheck[] = [
  { icon: "check", text: "Isolated multi-tenant data segmentation" },
  { icon: "check", text: "Real-time WebSocket collaboration" },
  { icon: "check", text: "Automated subscription & seat provisioning" },
];

const pillar3Checks: PillarCheck[] = [
  { icon: "check", text: "Retrieval-Augmented LLM knowledge bots" },
  { icon: "check", text: "High-volume ETL transformation pipelines" },
  { icon: "check", text: "Third-party webhook orchestration" },
];

/**
 * Technology in Action (export focus_owl_tech_technologies/code.html §4).
 * Deep navy showcase section with three pillars — Tailored Systems,
 * Multi-Tenant SaaS Ecosystems (Day2Do brand), Enterprise Automation & AI Fabric.
 * "Sub-50ms" latency claim from the export is not shipped (unverified).
 */
export function TechnologiesInAction() {
  return (
    <section className="w-full py-20 bg-surface-dark-base text-surface-pure relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-40 right-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"
      />
      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-dark-elevated text-primary-fixed-dim font-label-eyebrow text-label-eyebrow uppercase font-bold tracking-wider mb-3">
              REAL-WORLD IMPLEMENTATION
            </div>
            <h2 className="font-headline-xl text-headline-xl font-bold text-surface-pure tracking-tight">
              Applied Technology Across Products &amp; Platforms
            </h2>
          </div>
          <p className="font-body-md text-body-md text-surface-dim max-w-md">
            We translate these core technologies into robust custom software,
            high-concurrency SaaS platforms, and enterprise automation engines.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Pillar 1: Custom Software Engineering */}
          <div className="bg-surface-dark-elevated rounded-2xl p-8 flex flex-col justify-between shadow-lg relative group overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary/40 group-hover:bg-primary transition-colors" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-label-eyebrow text-label-eyebrow uppercase px-3 py-1 rounded-full bg-surface-dark-base text-primary-fixed-dim font-bold">
                  Tailored Systems
                </span>
                <Icon name="widgets" className="text-outline-variant" />
              </div>
              <h3 className="font-headline-md text-headline-md font-bold text-surface-pure mb-3">
                Custom Software Engineering
              </h3>
              <p className="font-body-sm text-body-sm text-surface-dim mb-6 leading-relaxed">
                Tailored business engines built with Next.js, TypeScript, and
                microservices for bespoke corporate workflows that outgrow
                commercial off-the-shelf software.
              </p>
              <PillarChecks items={pillar1Checks} />
            </div>
            <PillarFooter
              stackClass="font-label-sm text-label-sm text-outline-variant"
              stackText="React • Node • PostgreSQL"
              iconName="arrow_forward"
            />
          </div>

          {/* Pillar 2: Multi-Tenant SaaS Ecosystems (Day2Do) */}
          <div className="bg-surface-dark-elevated rounded-2xl p-8 flex flex-col justify-between shadow-xl relative group overflow-hidden ring-1 ring-primary/30">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-container via-brand-azure-hover to-tertiary-fixed-dim" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-label-eyebrow text-label-eyebrow uppercase px-3 py-1 rounded-full bg-primary/20 text-tertiary-fixed-dim font-bold">
                  Flagship SaaS Platform
                </span>
                <Icon name="stars" className="text-primary-fixed-dim" />
              </div>
              {/* Day2Do Showcase Brand Card */}
              <div className="bg-surface-pure rounded-xl p-5 mb-6 flex items-center justify-between shadow-inner">
                <Image
                  src="/images/day2do-logo.jpg"
                  alt="Day2Do — Marketing, Made Simple"
                  width={512}
                  height={341}
                  className="h-10 object-contain"
                />
                <div className="flex flex-col text-right">
                  <span className="font-label-eyebrow text-label-eyebrow uppercase text-primary font-bold">
                    Production
                  </span>
                  <span className="font-label-sm text-label-sm text-text-secondary-dark font-medium">
                    Marketing SaaS
                  </span>
                </div>
              </div>
              <h3 className="font-headline-md text-headline-md font-bold text-surface-pure mb-3">
                Multi-Tenant SaaS Ecosystems
              </h3>
              <p className="font-body-sm text-body-sm text-surface-dim mb-6 leading-relaxed">
                Built on scalable cloud containers and real-time WebSockets,
                Day2Do exemplifies how Focus Owl Tech architects unified
                marketing management with rapid approvals and multi-channel
                dispatch.
              </p>
              <PillarChecks items={pillar2Checks} />
            </div>
            <PillarFooter
              stackClass="font-label-sm text-label-sm"
              stackText="Docker • AWS • Redis • WS"
              iconName="verified"
            />
          </div>

          {/* Pillar 3: Enterprise Automation & AI Fabric */}
          <div className="bg-surface-dark-elevated rounded-2xl p-8 flex flex-col justify-between shadow-lg relative group overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-tertiary-container/60 group-hover:bg-tertiary-container transition-colors" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-label-eyebrow text-label-eyebrow uppercase px-3 py-1 rounded-full bg-surface-dark-base text-tertiary-fixed-dim font-bold">
                  Cognitive Pipelines
                </span>
                <Icon name="psychology" className="text-outline-variant" />
              </div>
              <h3 className="font-headline-md text-headline-md font-bold text-surface-pure mb-3">
                Enterprise Automation &amp; AI Fabric
              </h3>
              <p className="font-body-sm text-body-sm text-surface-dim mb-6 leading-relaxed">
                Connecting legacy endpoints with modern LLM workflows,
                automated event pipelines, and secure cloud synchronization for
                zero-loss operations.
              </p>
              <PillarChecks items={pillar3Checks} />
            </div>
            <PillarFooter
              stackClass="font-label-sm text-label-sm text-outline-variant"
              stackText="OpenAI • LangChain • FastAPI"
              iconName="arrow_forward"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

TechnologiesInAction.displayName = "TechnologiesInAction";
