import Link from "next/link";
import { ContentPage, ContentSection, TextSections } from "@/components/site/ContentPage";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { aboutCopy as copy, companyRows, page, sections } from "@/lib/content/chi-siamo";
import { siteCopy } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <TextSections sections={sections} />
    <ContentSection title={copy.details}>
      <div className="table-scroll table-compact"><table>
        <caption className="sr-only">{copy.details}</caption>
        <thead><tr><th scope="col">{copy.field}</th><th scope="col">{copy.value}</th></tr></thead>
        <tbody>{companyRows.filter(([, value]) => value !== null || SHOW_PLACEHOLDERS).map(([label, value]) => (
          <tr key={label}><th scope="row">{label}</th><td>{value ?? siteCopy.pending}</td></tr>
        ))}</tbody>
      </table></div>
    </ContentSection>
    {SHOW_PLACEHOLDERS && <ContentSection title={copy.people}><p>{copy.peoplePending}</p></ContentSection>}
    <div className="section shell"><Link className="button button-primary" href="/contatti">{copy.write}</Link></div>
  </ContentPage>;
}
