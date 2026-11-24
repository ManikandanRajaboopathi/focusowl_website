import type { Metadata } from "next";
import { PageShell } from "@/components/layout";
import {
  TechnologiesClosingCta,
  TechnologiesHero,
  TechnologiesInAction,
  TechnologiesPrinciples,
  TechnologiesStack,
} from "@/components/sections/technologies";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Architecture overview from Focus Owl Tech — the Day2Do SaaS platform, engineering principles, and the technology stack behind mission-critical enterprise systems.",
};

export default function TechnologiesPage() {
  return (
    <PageShell headerVariant="a-tech">
      <TechnologiesHero />
      <TechnologiesStack />
      <TechnologiesPrinciples />
      <TechnologiesInAction />
      <TechnologiesClosingCta />
    </PageShell>
  );
}
