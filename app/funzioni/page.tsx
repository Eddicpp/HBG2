import { Features } from "@/components/landing/features";
import { Invoice } from "@/components/landing/invoice";
import { plans } from "@/components/landing/offer";
import { DemoLink, TrialLink } from "@/components/landing/shared";
import { ContentPage, ContentSection, RelatedLinks } from "@/components/site/ContentPage";
import { featureCopy as copy, featureMatrix, hubFeatures, page } from "@/lib/content/funzioni";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <Features features={hubFeatures} title={copy.hubHeading} />
    <ContentSection title={copy.limitsTitle}><p>{copy.limits}</p></ContentSection>
    <ContentSection title={copy.plansTitle}>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={copy.plansTitle}>
        <table>
          <caption className="sr-only">{copy.plansTitle}</caption>
          <thead><tr><th scope="col">{copy.column}</th>{plans.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr></thead>
          <tbody>{featureMatrix.map(({ label, cells }) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, i) => <td key={plans[i].name}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </ContentSection>
    <RelatedLinks paths={["/prezzi"]} />
    <Invoice />
    <div className="section shell button-group"><TrialLink section="funzioni" /><DemoLink section="funzioni" /></div>
  </ContentPage>;
}
