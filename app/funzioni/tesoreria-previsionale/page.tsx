import { CashSimulator } from "@/components/landing/CashSimulator";
import { ContentPage, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { limits, page, sections } from "@/lib/content/tesoreria-previsionale";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={sections} />
    <CashSimulator />
    <TextSections sections={[limits]} />
    <RelatedLinks paths={["/funzioni/scadenziario", "/da-excel", "/prezzi"]} />
  </ContentPage>;
}
