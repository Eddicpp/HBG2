import { Schedule } from "@/components/landing/schedule";
import { ContentPage, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { page, sections } from "@/lib/content/scadenziario";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={sections} />
    <div className="shell"><Schedule /></div>
    <RelatedLinks paths={["/funzioni/tesoreria-previsionale", "/risorse"]} />
  </ContentPage>;
}
