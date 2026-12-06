import { Security } from "@/components/landing/security";
import { ContentPage, ContentSection, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { company } from "@/lib/company";
import { capabilities, page, sections, securityCopy } from "@/lib/content/sicurezza";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <ContentSection title={capabilities.title}>
      <div className="split-section">{capabilities.columns.map(({ title, items }) => (
        <div key={title}><h3>{title}</h3><ul className="content-list">{items.map((s) => <li key={s}>{s}</li>)}</ul></div>
      ))}</div>
    </ContentSection>
    <Security />
    <TextSections sections={sections} />
    <ContentSection title={securityCopy.contact}><a className="button button-secondary" href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a></ContentSection>
    <RelatedLinks paths={["/privacy", "/dpa", "/nda", "/funzioni/accesso-commercialista"]} />
  </ContentPage>;
}
