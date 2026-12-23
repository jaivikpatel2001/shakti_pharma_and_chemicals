import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { sourcing } from "@/content/sourcing";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Approval, Makers, Papers, Reasons } from "@/sections/sourcing";

export const metadata = pageMeta("Pharmaceutical raw material sourcing", sourcing.lead, "/sourcing");

export default function Sourcing() {
  if (!isPageEnabled("/sourcing")) return <ComingSoon name="sourcing" />;
  return (
    <>
      <PageHero title={sourcing.title} lead={sourcing.lead} photo={sourcing.image} shape="edge" />
      <Reasons />
      <Approval />
      <Papers />
      <Makers />
      <NextStep href="/supply" label="See how it reaches you" text="Orders, storage, papers and transport." />
    </>
  );
}
