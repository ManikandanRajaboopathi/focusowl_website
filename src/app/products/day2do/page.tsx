import type { Metadata } from "next";
import { PageShell } from "@/components/layout";
import {
  Day2DoHero,
  Day2DoDashboardPreview,
  Day2DoKeyModules,
  Day2DoArchitectureStrip,
  Day2DoEarlyAdopter,
} from "@/components/sections/day2do";

export const metadata: Metadata = {
  title: "Day2Do",
  description:
    "Day2Do — Focus Owl Tech's flagship marketing management and automation SaaS product. Unites campaign planning, approvals, and publishing in one connected workspace.",
};

export default function Day2DoPage() {
  return (
    <PageShell headerVariant="a-classic">
      <Day2DoHero />
      <Day2DoDashboardPreview />
      <Day2DoKeyModules />
      <Day2DoArchitectureStrip />
      <Day2DoEarlyAdopter />
    </PageShell>
  );
}
