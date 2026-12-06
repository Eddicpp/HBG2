import { CashSimulator } from "@/components/landing/CashSimulator";
import { FeaturePreview } from "@/components/landing/features";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { featureFor } from "@/lib/content/funzioni";
import { limits, page, sections } from "@/lib/content/tesoreria-previsionale";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/da-excel", "/prezzi"]}>
    <TextSections sections={[...sections, limits]} aside={<FeaturePreview feature={featureFor("cassa")} />} />
    <CashSimulator />
  </ContentPage>;
}
