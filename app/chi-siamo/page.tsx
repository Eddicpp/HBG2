import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { aboutCopy as copy, companyRows, page, sections } from "@/lib/content/chi-siamo";
import { siteCopy } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

const people = SHOW_PLACEHOLDERS ? [{ title: copy.people, text: copy.peoplePending }] : [];

export default function Page() {
  return <ContentPage page={page} related={["/contatti", "/sicurezza"]}>
    <TextSections sections={[...sections, ...people]} aside={
      <div className="table-scroll table-compact">
        <table>
          <caption className="table-caption">{copy.details}</caption>
          <thead className="sr-only"><tr><th scope="col">{copy.field}</th><th scope="col">{copy.value}</th></tr></thead>
          <tbody>{companyRows.filter(([, value]) => value !== null || SHOW_PLACEHOLDERS).map(([label, value]) => (
            <tr key={label}><th scope="row">{label}</th><td>{value ?? siteCopy.pending}</td></tr>
          ))}</tbody>
        </table>
      </div>
    } />
  </ContentPage>;
}
