import { Icon } from "@/components/ui";

interface Metric {
  label: string;
  value: string;
  valueClass: string;
  barClass: string;
  barWidth: string;
}

const legacyMetrics: Metric[] = [
  {
    label: "Campaign Launch Cycle",
    value: "Multi-week",
    valueClass: "text-slate-900",
    barClass: "bg-slate-500",
    barWidth: "w-[85%]",
  },
  {
    label: "API Integration Overhead",
    value: "Many vendors",
    valueClass: "text-rose-600",
    barClass: "bg-rose-500/80",
    barWidth: "w-[90%]",
  },
  {
    label: "Maintenance Overhead / Mo",
    value: "High eng hours",
    valueClass: "text-slate-900",
    barClass: "bg-slate-500",
    barWidth: "w-[75%]",
  },
];

const unifiedMetrics: Metric[] = [
  {
    label: "Campaign Launch Cycle",
    value: "Same-day",
    valueClass: "text-blue-700",
    barClass: "bg-blue-600",
    barWidth: "w-[14%]",
  },
  {
    label: "Integration Architecture",
    value: "Single Pane Engine",
    valueClass: "text-blue-700",
    barClass: "bg-blue-600",
    barWidth: "w-[100%]",
  },
  {
    label: "Maintenance Overhead / Mo",
    value: "Low overhead",
    valueClass: "text-emerald-600",
    barClass: "bg-emerald-500",
    barWidth: "w-[6%]",
  },
];

export function HomeEfficiencyMatrix() {
  return (
    <section
      id="efficiency-matrix"
      className="w-full py-20 md:py-28 bg-surface-canvas border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-margin space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase text-blue-600 tracking-widest font-headline">
            Empirical Advantage
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Architectural Efficiency Matrix
          </h2>
          <p className="text-base text-slate-600">
            Comparing fragmented legacy SaaS configurations against the unified
            Focus Owl Tech computational environment.
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Legacy */}
            <div className="md:col-span-5 bg-slate-50 border border-slate-200/80 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
                <span className="font-headline text-base font-bold text-slate-700">
                  Fragmented Stack
                </span>
                <span className="text-[11px] font-bold bg-rose-50 border border-rose-200 text-rose-700 px-2.5 py-0.5 rounded-full">
                  High Friction
                </span>
              </div>
              <div className="space-y-4 text-xs">
                {legacyMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between text-slate-600 mb-1">
                      <span>{m.label}</span>
                      <span className={m.valueClass}>{m.value}</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className={`${m.barClass} h-full ${m.barWidth} rounded-full`} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2 text-xs text-slate-500 leading-relaxed">
                Result: Disconnected customer data silos, slow marketing agility,
                and escalating API license costs.
              </div>
            </div>

            {/* VS */}
            <div className="md:col-span-2 flex flex-col items-center justify-center text-center py-2">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-lg shadow-blue-500/30">
                VS
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 mt-2 font-headline">
                Unified Approach
              </span>
            </div>

            {/* Unified */}
            <div className="md:col-span-5 bg-gradient-to-b from-blue-50/70 to-indigo-50/40 border-2 border-blue-500/60 p-6 rounded-2xl space-y-4 shadow-md relative">
              <div className="flex items-center justify-between pb-3 border-b border-blue-200/60">
                <span className="font-headline text-base font-bold text-blue-900">
                  Focus Owl + Day2Do
                </span>
                <span className="text-[11px] font-bold bg-blue-600 text-white px-2.5 py-0.5 rounded-full shadow-sm">
                  Unified Matrix
                </span>
              </div>
              <div className="space-y-4 text-xs">
                {unifiedMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between text-blue-950 font-medium mb-1">
                      <span>{m.label}</span>
                      <span className={m.valueClass}>{m.value}</span>
                    </div>
                    <div className="w-full bg-blue-200/60 h-2 rounded-full overflow-hidden">
                      <div className={`${m.barClass} h-full ${m.barWidth} rounded-full`} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2 text-xs text-blue-950 font-semibold flex items-center gap-1.5">
                <Icon name="verified" className="text-blue-600 text-base" />
                Empowers real-time cross-channel marketing autonomy with immediate
                attribution.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

HomeEfficiencyMatrix.displayName = "HomeEfficiencyMatrix";
