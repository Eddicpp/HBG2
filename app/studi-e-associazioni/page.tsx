import { DemoLink } from "@/components/landing/shared";
import { ContentPage, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { page, sections, studioDemo } from "@/lib/content/studi-e-associazioni";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={sections} />
    <div className="section shell"><DemoLink label={studioDemo} section="studi-e-associazioni" /></div>
    <RelatedLinks paths={["/funzioni/accesso-commercialista", "/risorse/adeguati-assetti"]} />
  </ContentPage>;
}
