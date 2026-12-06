import { HowItWorks } from "@/components/landing/how-it-works";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { Onboarding } from "@/components/site/Onboarding";
import { afterTrial, page, stepCopy, steps } from "@/lib/content/come-funziona";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/prezzi", "/da-excel"]}>
    <HowItWorks steps={steps} title={stepCopy.fullHeading} />
    <Onboarding />
    <TextSections sections={[afterTrial]} tint />
  </ContentPage>;
}
