import { legalCopy, type LegalDocument } from "@/lib/content/legale";
import { pageMetadata } from "@/lib/seo";
import { ContentPage, ContentSection } from "./ContentPage";
import { SiteAnchor } from "./SiteAnchor";

export function legalMetadata(doc: LegalDocument) {
  return { ...pageMetadata(doc), robots: { index: true, follow: true } };
}

export function LegalPage({ doc }: { doc: LegalDocument }) {
  return <ContentPage page={doc}>
    <ContentSection title={legalCopy.summary}>
      <ul className="content-list">{doc.points.map((point) => <li key={point}>{point}</li>)}</ul>
      <p className="body-copy">{legalCopy.updated}: {doc.updated ?? legalCopy.dateUnavailable}</p>
      {doc.source && <SiteAnchor className="button button-secondary" href={doc.source}>{legalCopy.fullText}</SiteAnchor>}
      {doc.alternative && <SiteAnchor className="button button-secondary" href={doc.alternative.href}>{doc.alternative.label}</SiteAnchor>}
    </ContentSection>
  </ContentPage>;
}
