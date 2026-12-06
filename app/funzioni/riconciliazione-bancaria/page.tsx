import { FeaturePreview } from "@/components/landing/features";
import { ContentPage, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { movements } from "@/lib/content/funzioni";
import { page, sections } from "@/lib/content/riconciliazione-bancaria";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={sections} />
    <div className="shell"><FeaturePreview feature={movements} /></div>
    <RelatedLinks paths={["/funzioni/accesso-commercialista", "/banche-e-integrazioni"]} />
  </ContentPage>;
}
