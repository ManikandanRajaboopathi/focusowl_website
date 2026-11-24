import { Icon } from "@/components/ui";
import { cn } from "@/lib/cn";

interface TopologyLayer {
  icon: string;
  iconClass: string;
  title: string;
  description: string;
}

const layers: TopologyLayer[] = [
  {
    icon: "web",
    iconClass: "bg-primary-container text-on-primary",
    title: "Client & Edge Presentation",
    description: "Next.js SSR • React Islands • CDN Mesh",
  },
  {
    icon: "alt_route",
    iconClass: "bg-surface-dark-elevated text-primary-fixed-dim",
    title: "Intelligent API Gateway",
    description: "Rate-Limiting • Token Validation • gRPC Router",
  },
  {
    icon: "memory",
    iconClass: "bg-primary text-on-primary",
    title: "Distributed Microservices",
    description: "Node.js Workers • Event Pub/Sub • Task Queues",
  },
  {
    icon: "database",
    iconClass: "bg-tertiary-container text-on-primary",
    title: "Multi-Model Database Fabric",
    description: "PostgreSQL (ACID) • MongoDB • In-Memory Cache",
  },
  {
    icon: "cloud_sync",
    iconClass: "bg-surface-dark-base text-surface-pure",
    title: "Infrastructure & DevOps Plane",
    description: "AWS VPC • Dockerized Clusters • CI/CD Triggers",
  },
];

/**
 * Topology map (export focus_owl_tech_technologies/code.html §1 right side).
 * Vertical stack of architecture layers with an animated dashed connector
 * (globals.css `.stream-line`) and pulse glow on layer icons.
 * Responsive: layers stack on mobile; connector stays full height.
 */
export function TechnologiesTopologyMap() {
  return (
    <div className="w-full bg-surface-pure rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] relative overflow-hidden">
      {/* Header bar of the diagram */}
      <div className="flex items-center justify-between pb-5 mb-5 border-b border-surface-container-high">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-surface-container-highest" />
          <span className="w-3 h-3 rounded-full bg-surface-container-highest" />
          <span className="w-3 h-3 rounded-full bg-surface-container-highest" />
            <span className="font-label-eyebrow text-label-eyebrow uppercase text-secondary font-bold ml-2">
              Architecture Topology
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container text-primary font-label-sm font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            Architecture Layers
          </div>
      </div>

      {/* Interconnected Stacks Visualization */}
      <div className="space-y-3.5 relative">
        {/* Connector line — animated dashed stroke (globals.css .stream-line) */}
        <svg
          aria-hidden="true"
          className="absolute left-5 top-4 bottom-4 w-0.5 pointer-events-none text-primary -z-0"
          viewBox="0 0 10 360"
        >
          <line
            className="stream-line"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            x1="5"
            y1="0"
            x2="5"
            y2="360"
          />
        </svg>

        {layers.map((layer, index) => (
          <div
            key={layer.title}
            className={cn(
              "relative z-10 flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors group",
              index === 0 && "animate-float-slow",
              index === 2 && "animate-float-med",
              index === 3 && "animate-float-fast",
            )}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center shadow-sm animate-pulse-ring",
                  layer.iconClass,
                )}
              >
                <Icon name={layer.icon} className="text-[16px]" />
              </span>
              <div>
                <div className="font-label-md text-label-md font-bold text-on-surface">
                  {layer.title}
                </div>
                <div className="font-label-sm text-label-sm text-secondary">
                  {layer.description}
                </div>
              </div>
            </div>
            <span className="font-label-eyebrow text-label-eyebrow uppercase px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant font-bold">
              L{index + 1}
            </span>
          </div>
        ))}
      </div>

      {/* Footer metrics row (neutral replacement of export "Verified Enterprise Stack") */}
      <div className="mt-5 pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-surface-container-high text-secondary">
        <span className="font-label-sm flex items-center gap-1.5">
          <Icon name="hub" className="text-primary text-[15px]" />
          Enterprise Architecture Overview
        </span>
        <span className="font-label-sm flex items-center gap-1.5">
          <Icon name="monitor_heart" className="text-primary text-[15px]" />
          Observability &amp; Monitoring
        </span>
      </div>
    </div>
  );
}

TechnologiesTopologyMap.displayName = "TechnologiesTopologyMap";
