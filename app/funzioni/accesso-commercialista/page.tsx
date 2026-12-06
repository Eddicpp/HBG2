import { FeaturePreview } from "@/components/landing/features";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { featureFor } from "@/lib/content/funzioni";
import { page, sections } from "@/lib/content/accesso-commercialista";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/studi-e-associazioni", "/sicurezza", "/prezzi"]}>
    <TextSections sections={sections} aside={<FeaturePreview feature={featureFor("studio")} />} />
  </ContentPage>;
}
