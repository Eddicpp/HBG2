import { FeaturePreview } from "@/components/landing/features";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { featureFor } from "@/lib/content/funzioni";
import { page, sections } from "@/lib/content/iva-e-f24";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/scadenze-16-2027.ics", "/da-excel", "/risorse/acconto-iva-2026"]}>
    <TextSections sections={sections} aside={<FeaturePreview feature={featureFor("iva")} />} />
  </ContentPage>;
}
