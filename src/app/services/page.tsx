import type { Metadata } from "next";
import { PageShell } from "@/components/layout";
import {
  ServicesArchetypes,
  ServicesApproach,
  ServicesClosingCta,
  ServicesCore,
  ServicesHero,
  ServicesTechCapabilities,
  ServicesValues,
} from "@/components/sections/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, SaaS product development, CRM & ERP, web and mobile apps, cloud engineering, and AI automation from Focus Owl Tech.",
};

export default function ServicesPage() {
  return (
    <PageShell headerVariant="a-classic">
      <ServicesHero />
      <ServicesCore />
      <ServicesApproach />
      <ServicesTechCapabilities />
      <ServicesArchetypes />
      <ServicesValues />
      <ServicesClosingCta />
    </PageShell>
  );
}
