import { HowItWorks } from "@/components/landing/how-it-works";
import { DemoLink, TrialLink } from "@/components/landing/shared";
import { ContentPage, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { Onboarding } from "@/components/site/Onboarding";
import { afterTrial, page, stepCopy, steps } from "@/lib/content/come-funziona";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <HowItWorks steps={steps} title={stepCopy.fullHeading} />
    <Onboarding />
    <TextSections sections={[afterTrial]} />
    <div className="section shell button-group"><TrialLink section="come-funziona" /><DemoLink section="come-funziona" /></div>
    <RelatedLinks paths={["/da-excel"]} />
  </ContentPage>;
}
