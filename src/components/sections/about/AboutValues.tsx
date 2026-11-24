import { Container, Icon } from "@/components/ui";

interface ValueItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  span?: boolean;
}

const values: ValueItem[] = [
  {
    id: "focus",
    icon: "center_focus_strong",
    title: "1. Focus",
    description:
      "Relentless concentration on solving core business problems without unnecessary complexity or bloat.",
  },
  {
    id: "innovation",
    icon: "lightbulb",
    title: "2. Innovation",
    description:
      "Pioneering practical, modern technology solutions that create tangible operational leverage.",
  },
  {
    id: "ownership",
    icon: "shield_person",
    title: "3. Ownership",
    description:
      "Uncompromising accountability from initial architecture through production lifecycle.",
  },
  {
    id: "collaboration",
    icon: "group_work",
    title: "4. Collaboration",
    description:
      "Transparent, unified partnerships with teams, stakeholders, and end-users.",
  },
  {
    id: "engineering-excellence",
    icon: "military_tech",
    title: "5. Engineering Excellence",
    description:
      "Unwavering commitment to clean code, robust architecture, and durable craftsmanship across every layer of the stack.",
    span: true,
  },
];

/** Five foundational value cards (export §6). */
export function AboutValues() {
  return (
    <section className="w-full bg-surface-canvas py-space-xl border-b border-border-light">
      <Container>
        <div className="flex flex-col gap-space-xs max-w-2xl mb-space-xl">
          <span className="font-label-eyebrow text-label-eyebrow text-primary tracking-widest uppercase">
            Foundational Values
          </span>
          <h2 className="font-headline text-headline-xl max-md:text-headline-xl-mobile text-text-primary-dark tracking-tight">
            The Principles That Guide Us
          </h2>
          <p className="font-body-md text-body-md text-text-secondary-dark">
            Our engineering culture is anchored in operational clarity, personal
            accountability, and architectural integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {values.map((value) => (
            <div
              key={value.id}
              className={
                value.span
                  ? "p-space-lg rounded-xl bg-surface-pure border border-border-light shadow-sm flex flex-col gap-3 md:col-span-2 lg:col-span-2"
                  : "p-space-lg rounded-xl bg-surface-pure border border-border-light shadow-sm flex flex-col gap-3"
              }
            >
              <span className="w-10 h-10 rounded-lg bg-primary-container/10 text-primary flex items-center justify-center">
                <Icon name={value.icon} className="text-[22px]" />
              </span>
              <h3 className="font-headline text-headline-sm text-text-primary-dark">
                {value.title}
              </h3>
              <p className="font-body-sm text-body-sm text-text-secondary-dark leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

AboutValues.displayName = "AboutValues";
