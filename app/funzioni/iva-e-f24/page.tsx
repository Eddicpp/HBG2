import { ContentPage, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { page, sections } from "@/lib/content/iva-e-f24";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={sections} />
    <RelatedLinks paths={["/scadenze-16-2027.ics", "/da-excel", "/risorse/acconto-iva-2026"]} />
  </ContentPage>;
}
