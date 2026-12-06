import { Faq } from "@/components/landing/faq";
import { Pricing } from "@/components/landing/pricing";
import { ContentPage, ContentSection, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { detailedPlans, enterprise, extras, page, pricesFaq } from "@/lib/content/prezzi";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);
const money = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });

export default function Page() {
  return <ContentPage page={page}>
    <Pricing data={detailedPlans} />
    <ContentSection title={extras.title}>
      <p>{extras.intro}</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={extras.title}>
        <table>
          <caption className="sr-only">{extras.title}</caption>
          <thead><tr>{extras.headers.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
          <tbody>{extras.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td>{money.format(r.monthlyPrice)}</td><td>{r.description}</td></tr>)}</tbody>
        </table>
      </div>
    </ContentSection>
    <TextSections sections={[enterprise]} />
    <Faq {...pricesFaq} />
    <RelatedLinks paths={SHOW_PLACEHOLDERS ? ["/faq", "/funzioni/accesso-commercialista", "/ets"] : ["/faq", "/funzioni/accesso-commercialista"]} />
  </ContentPage>;
}
