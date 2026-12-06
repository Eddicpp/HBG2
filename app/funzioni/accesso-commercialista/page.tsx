import { ContentPage, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { page, sections } from "@/lib/content/accesso-commercialista";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={sections} />
    <RelatedLinks paths={["/studi-e-associazioni", "/sicurezza", "/prezzi"]} />
  </ContentPage>;
}
