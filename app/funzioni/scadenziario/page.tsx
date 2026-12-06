import { Schedule } from "@/components/landing/schedule";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { page, sections } from "@/lib/content/scadenziario";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/prezzi", "/risorse"]}>
    <TextSections sections={sections} aside={<Schedule />} />
  </ContentPage>;
}
