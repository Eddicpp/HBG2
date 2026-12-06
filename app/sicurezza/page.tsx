import { Security } from "@/components/landing/security";
import { ContentPage, ContentSection, TextSections } from "@/components/site/ContentPage";
import { company } from "@/lib/company";
import { capabilities, page, sections, securityCopy } from "@/lib/content/sicurezza";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/privacy", "/dpa", "/nda", "/funzioni/accesso-commercialista"]}>
    <section className="section">
      <div className="shell">
        <h2>{capabilities.title}</h2>
        <div className="fit-columns">{capabilities.columns.map(({ title, items }) => (
          <div key={title}><h3>{title}</h3><ul className="content-list">{items.map((s) => <li key={s}>{s}</li>)}</ul></div>
        ))}</div>
      </div>
    </section>
    <Security />
    <TextSections sections={sections} tint />
    <ContentSection title={securityCopy.contact}><a className="button button-secondary" href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a></ContentSection>
  </ContentPage>;
}
