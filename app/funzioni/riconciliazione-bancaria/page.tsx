import { FeaturePreview } from "@/components/landing/features";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { featureFor } from "@/lib/content/funzioni";
import { page, sections } from "@/lib/content/riconciliazione-bancaria";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/come-funziona", "/banche-e-integrazioni"]}>
    <TextSections sections={sections} aside={<FeaturePreview feature={featureFor("movimenti")} />} />
  </ContentPage>;
}
