import { PageShell } from "@/components/layout";
import {
  HomeClosingCta,
  HomeDay2DoVision,
  HomeEfficiencyMatrix,
  HomeFuturePipeline,
  HomeHero,
  HomePillars,
  HomeProducts,
} from "@/components/sections/home";

export default function HomePage() {
  return (
    <PageShell headerVariant="b">
      <HomeHero />
      <HomePillars />
      <HomeProducts />
      <HomeFuturePipeline />
      <HomeEfficiencyMatrix />
      <HomeDay2DoVision />
      <HomeClosingCta />
    </PageShell>
  );
}
