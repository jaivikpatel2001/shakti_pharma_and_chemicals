import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { supply } from "@/content/supply";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Order, Papers, Storage } from "@/sections/supply";

export const metadata = pageMeta("Bulk supply, storage and export documents", supply.lead, "/supply");

export default function Supply() {
  if (!isPageEnabled("/supply")) return <ComingSoon name="supply" />;
  return (
    <>
      <PageHero title={supply.title} lead={supply.lead} photo={supply.image} shape="full" />
      <Order />
      <Storage />
      <Papers />
      <NextStep href="/quality" label="See how each batch is tested" text="What we check, and the documents you can ask for." />
    </>
  );
}
