import type { Metadata } from "next";
import { PageShell } from "@/components/layout";
import {
  ProductsHero,
  ProductsFlagshipDay2Do,
  ProductsDashboardModules,
  ProductsUpcoming,
  ProductsPhilosophy,
  ProductsClosingCta,
} from "@/components/sections/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Focus Owl Tech product ecosystem — Day2Do, the flagship marketing automation SaaS, plus planned and conceptual innovations.",
};

export default function ProductsPage() {
  return (
    <PageShell headerVariant="b">
      <ProductsHero />
      <ProductsFlagshipDay2Do />
      <ProductsDashboardModules />
      <ProductsUpcoming />
      <ProductsPhilosophy />
      <ProductsClosingCta />
    </PageShell>
  );
}
