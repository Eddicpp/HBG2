import Link from "next/link";
import { Comparison } from "@/components/landing/comparison";
import { Guarantees } from "@/components/landing/guarantees";
import { Schedule } from "@/components/landing/schedule";
import { ContentPage, ContentSection, TextSections } from "@/components/site/ContentPage";
import { calendar, comparison, excelHome, page, problem, sixteenth } from "@/lib/content/da-excel";
import { routeLabels } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

// Pagina di atterraggio della campagna del 16 (link UTM in lib/content/da-excel.ts).
export default function Page() {
  return <ContentPage page={page} related={["/come-funziona", "/funzioni/tesoreria-previsionale", "/prezzi"]}>
    <TextSections sections={[problem, { title: excelHome.note, text: excelHome.intro }]} aside={<Schedule showTemplates />} />
    <Comparison excelOnly={comparison} />
    <ContentSection title={sixteenth.title} id="scadenze-16" tint>
      <p className="body-copy">{sixteenth.text}</p>
      <h3>{calendar.title}</h3>
      <a className="button button-primary" href={calendar.path} download>{calendar.action}</a>
      <p className="body-copy">{calendar.note}</p>
      <Link className="more-link button button-secondary" href="/funzioni/iva-e-f24">{routeLabels.vat}</Link>
    </ContentSection>
    <Guarantees />
  </ContentPage>;
}
