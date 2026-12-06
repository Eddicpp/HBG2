import { DemoLink } from "@/components/landing/shared";
import { ContentPage, ContentSection, TextSections } from "@/components/site/ContentPage";
import { etsPlan, page, sections } from "@/lib/content/ets";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/per-chi-e", "/funzioni/tesoreria-previsionale", "/prezzi"]}>
    <TextSections sections={sections} />
    <ContentSection title={etsPlan.title} tint>
      {etsPlan.proposal && <p>{etsPlan.proposal}</p>}
      <DemoLink label={etsPlan.contact} section="ets" />
    </ContentSection>
  </ContentPage>;
}
