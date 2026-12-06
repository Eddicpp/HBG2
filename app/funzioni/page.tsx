import Link from "next/link";
import { Invoice } from "@/components/landing/invoice";
import { ContentPage, ContentSection } from "@/components/site/ContentPage";
import { FeatureCards } from "@/components/site/FeatureCards";
import { featureCopy as copy, page } from "@/lib/content/funzioni";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <ContentSection title={copy.hubHeading}><FeatureCards /></ContentSection>
    <ContentSection title={copy.limitsTitle}>
      <p className="body-copy">{copy.limits}</p>
      <Link className="more-link button button-secondary" href="/prezzi#piani">{copy.comparePlans}</Link>
    </ContentSection>
    <Invoice />
  </ContentPage>;
}
