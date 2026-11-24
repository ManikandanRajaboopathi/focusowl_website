import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui";

interface Pillar {
  id: string;
  eyebrow: string;
  eyebrowClass: string;
  iconBox: string;
  icon: string;
  iconClass: string;
  title: string;
  description: string;
  bullets: string[];
}

const pillars: Pillar[] = [
  {
    id: "autonomy",
    eyebrow: "Pillar 01 // AUTONOMY",
    eyebrowClass: "text-blue-600",
    iconBox: "bg-blue-100/70 border-blue-200 text-blue-600",
    icon: "smart_toy",
    iconClass: "text-blue-600",
    title: "Intelligent Automation",
    description:
      "Autonomous agent frameworks purpose-built for continuous systems orchestration, dynamic task mitigation, and autonomous self-healing data pipelines.",
    bullets: [
      "Context-aware micro-decision engines",
      "Responsive heuristics",
      "Fault-tolerant operational loops",
    ],
  },
  {
    id: "scale",
    eyebrow: "Pillar 02 // SCALE",
    eyebrowClass: "text-indigo-600",
    iconBox: "bg-indigo-100/70 border-indigo-200 text-indigo-600",
    icon: "cloud_sync",
    iconClass: "text-indigo-600",
    title: "Cloud & Data Fabric",
    description:
      "High-throughput event lake architectures supporting multi-cloud sync, partitioned telemetry caching, and large-scale real-time stream ingestion.",
    bullets: [
      "Fast query execution layer",
      "Zero-copy hybrid mesh queries",
      "Native multi-region failover",
    ],
  },
  {
    id: "integrity",
    eyebrow: "Pillar 03 // INTEGRITY",
    eyebrowClass: "text-emerald-700",
    iconBox: "bg-emerald-100/70 border-emerald-200 text-emerald-600",
    icon: "shield_lock",
    iconClass: "text-emerald-600",
    title: "Security & AI Governance",
    description:
      "Cryptographic zero-trust protocols coupled with real-time AI safety guardrails, automated data sanitization, and immutable audit logging.",
    bullets: [
      "Policy-aligned security controls",
      "Transparent model explainability logs",
      "Automated PII scrubbing and isolation",
    ],
  },
];

export function HomePillars() {
  return (
    <section
      id="pillars"
      className="w-full py-20 md:py-28 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-margin space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="text-xs font-bold uppercase text-blue-600 tracking-widest font-headline">
              Engineering Foundations
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              The Three Pillars of Focus Owl Technology
            </h2>
            <p className="text-base text-slate-600">
              Built on our guiding doctrine: Focus on complexity, Innovate through
              autonomous intelligence, and Solve structural friction permanently.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              Platform Standard:
            </span>
            <span className="bg-slate-100 border border-slate-200 px-3 py-1 rounded-md font-mono text-xs font-bold text-slate-800">
              OWL-CORE-2025.2
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.id}
              className="bg-slate-50/60 border border-slate-200/90 p-8 rounded-2xl space-y-4 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 hover:border-blue-300"
            >
              <div
                className={cn(
                  "text-[11px] font-bold uppercase tracking-widest font-headline",
                  p.eyebrowClass,
                )}
              >
                {p.eyebrow}
              </div>
              <div
                className={cn(
                  "w-12 h-12 rounded-xl border flex items-center justify-center",
                  p.iconBox,
                )}
              >
                <Icon name={p.icon} className={cn("text-2xl", p.iconClass)} />
              </div>
              <h3 className="font-headline text-xl font-bold text-slate-900">
                {p.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {p.description}
              </p>
              <ul className="space-y-2 pt-3 text-xs text-slate-600 border-t border-slate-200/60">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <Icon
                      name="done"
                      className={cn("text-sm font-bold", p.iconClass)}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

HomePillars.displayName = "HomePillars";
