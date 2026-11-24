import Link from "next/link";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";
import { Icon } from "@/components/ui";

interface Concept {
  id: string;
  icon: string;
  iconBox: string;
  iconClass: string;
  status: string;
  statusClass: string;
  title: string;
  titleHover: string;
  subtitle: string;
  description: string;
  tags: string[];
  stage: string;
  stageIconClass: string;
}

const concepts: Concept[] = [
  {
    id: "ops",
    icon: "account_tree",
    iconBox: "bg-blue-50 border-blue-200/80 text-blue-600",
    iconClass: "text-blue-600",
    status: "PLANNED CONCEPT • IN ARCHITECTURE",
    statusClass: "text-blue-700 bg-blue-50 border-blue-200",
    title: "Focus Owl Ops",
    titleHover: "group-hover:text-blue-600",
    subtitle: "Business Management Software",
    description:
      "Unified enterprise operations framework designed to orchestrate resource planning, cross-functional project telemetry, and autonomic workflows under a single control pane.",
    tags: ["Resource Planning", "Project Telemetry", "Cross-Team Workflows"],
    stage: "Core Spec Stage: Schema Modeling",
    stageIconClass: "text-blue-600",
  },
  {
    id: "mesh",
    icon: "device_hub",
    iconBox: "bg-indigo-50 border-indigo-200/80 text-indigo-600",
    iconClass: "text-indigo-600",
    status: "PLANNED CONCEPT • IN R&D",
    statusClass: "text-indigo-700 bg-indigo-50 border-indigo-200",
    title: "Focus Owl Mesh",
    titleHover: "group-hover:text-indigo-600",
    subtitle: "Cloud Fabric & Data Sync",
    description:
      "Decentralized data pipeline bridging hybrid-cloud storage with zero-copy stream ingestion and automated governance compliance across sovereign data regions.",
    tags: ["Hybrid Cloud", "Zero-Copy Ingestion", "Data Compliance"],
    stage: "Core Spec Stage: Mesh Protocol Prototyping",
    stageIconClass: "text-indigo-600",
  },
  {
    id: "governance",
    icon: "verified_user",
    iconBox: "bg-emerald-50 border-emerald-200/80 text-emerald-600",
    iconClass: "text-emerald-600",
    status: "PLANNED CONCEPT • PRE-RELEASE LABS",
    statusClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
    title: "Focus Owl Governance",
    titleHover: "group-hover:text-emerald-600",
    subtitle: "Compliance & AI Shield",
    description:
      "Continuous automated audit logging, transparent model explainability, and automated PII scrubbing purpose-built for enterprise AI deployments in regulated markets.",
    tags: ["Automated Audit", "Model Explainability", "Zero-Trust"],
    stage: "Core Spec Stage: Security Sandbox Benchmark",
    stageIconClass: "text-emerald-600",
  },
];

const hoverBorders = ["hover:border-blue-400", "hover:border-indigo-400", "hover:border-emerald-400"];

export function HomeFuturePipeline() {
  return (
    <section
      id="future-pipeline"
      className="w-full py-20 md:py-28 bg-slate-50 border-b border-slate-200/80"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-margin space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full w-fit">
              <Icon name="science" className="text-blue-600 text-xs" />
              <span className="text-xs font-bold uppercase text-blue-700 tracking-widest font-headline">
                PRODUCT PIPELINE // R&amp;D ROADMAP
              </span>
            </div>
            <h3 className="font-headline text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              More Innovations on the Horizon
            </h3>
            <p className="text-base text-slate-600 leading-relaxed font-body">
              Focus Owl Tech is continuously engineering the next generation of
              autonomous enterprise software. These upcoming platforms are in
              active development.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-mono text-slate-600 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600" aria-hidden="true" />
            <span>Parent Ecosystem: Focus Owl Tech R&amp;D</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {concepts.map((c, i) => (
            <div
              key={c.id}
              className={cn(
                "bg-white border border-slate-200/90 p-7 rounded-2xl space-y-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group",
                hoverBorders[i],
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform",
                      c.iconBox,
                    )}
                  >
                    <Icon name={c.icon} className={cn("text-2xl", c.iconClass)} />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full font-headline border",
                      c.statusClass,
                    )}
                  >
                    {c.status}
                  </span>
                </div>
                <div>
                  <h4
                    className={cn(
                      "font-headline text-xl font-bold text-slate-900 transition-colors",
                      c.titleHover,
                    )}
                  >
                    {c.title}
                  </h4>
                  <span className="text-xs font-medium text-slate-500">
                    {c.subtitle}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {c.description}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {c.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-slate-100 text-slate-700 text-[11px] font-medium px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                  <Icon name="terminal" className={cn("text-xs", c.stageIconClass)} />
                  <span>{c.stage}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200/80 p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <div className="font-headline text-base font-bold text-slate-900">
              Interested in early enterprise preview access or architectural
              co-design?
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Connect with our R&amp;D Lab to test preliminary APIs and provide
              architectural feedback for upcoming releases.
            </p>
          </div>
          <Link
            href={routes.contact}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100/70 border border-blue-200/80 px-5 py-2.5 rounded-xl transition-all shrink-0 shadow-sm"
          >
            <span>Join Architecture Preview Waitlist</span>
            <Icon name="arrow_forward" className="text-base" />
          </Link>
        </div>
      </div>
    </section>
  );
}

HomeFuturePipeline.displayName = "HomeFuturePipeline";
