import type { Metadata } from "next";
import { PageShell } from "@/components/layout";
import {
  AboutClosingCta,
  AboutEcosystem,
  AboutExpertise,
  AboutHero,
  AboutProcess,
  AboutValues,
  AboutWhoWeAre,
} from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Focus Owl Tech is a dual-engine engineering and product company — bespoke enterprise software and proprietary SaaS products built with Focus • Innovate • Solve.",
};

export default function AboutPage() {
  return (
    <PageShell headerVariant="a-classic">
      <AboutHero />
      <AboutWhoWeAre />
      <AboutExpertise />
      <AboutEcosystem />
      <AboutProcess />
      <AboutValues />
      <AboutClosingCta />
    </PageShell>
  );
}
