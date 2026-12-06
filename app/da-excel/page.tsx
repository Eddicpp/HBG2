import { Comparison } from "@/components/landing/comparison";
import { DemoLink, TrialLink } from "@/components/landing/shared";
import { ContentPage, ContentSection, TextSections } from "@/components/site/ContentPage";
import { calendar, comparison, page, problem, sixteenth } from "@/lib/content/da-excel";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={[problem]} />
    <Comparison excelOnly={comparison} />
    <TextSections sections={[sixteenth]} />
    <ContentSection title={calendar.title}>
      <a className="button button-primary" href={calendar.path} download>{calendar.action}</a>
      <p className="body-copy">{calendar.note}</p>
    </ContentSection>
    <div className="section shell button-group"><TrialLink section="da-excel" /><DemoLink section="da-excel" /></div>
  </ContentPage>;
}
