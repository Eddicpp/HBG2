import { FeaturePreview } from "@/components/landing/features";
import { DemoLink } from "@/components/landing/shared";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { featureFor } from "@/lib/content/funzioni";
import { page, sections, studioDemo } from "@/lib/content/studi-e-associazioni";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/funzioni/accesso-commercialista", "/risorse/adeguati-assetti", "/prezzi"]}>
    <TextSections sections={sections} aside={<>
      <FeaturePreview feature={featureFor("studio")} />
      <DemoLink label={studioDemo} section="studi-e-associazioni" />
    </>} />
  </ContentPage>;
}
