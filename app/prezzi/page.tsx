import { Comparison } from "@/components/landing/comparison";
import { Faq } from "@/components/landing/faq";
import { Guarantees } from "@/components/landing/guarantees";
import { PlanTable } from "@/components/landing/plan-table";
import { Pricing } from "@/components/landing/pricing";
import { ContentPage, ContentSection, TextSections } from "@/components/site/ContentPage";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { detailedPlans, enterprise, extras, page, pricesFaq } from "@/lib/content/prezzi";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);
const money = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });

export default function Page() {
  return <ContentPage page={page} related={SHOW_PLACEHOLDERS ? ["/faq", "/funzioni/accesso-commercialista", "/ets"] : ["/faq", "/funzioni/accesso-commercialista"]}>
    <Pricing data={detailedPlans} />
    <PlanTable />
    <ContentSection title={extras.title} id="add-on">
      <p className="body-copy">{extras.intro}</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={extras.title}>
        <table>
          <caption className="sr-only">{extras.title}</caption>
          <thead><tr>{extras.headers.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
          <tbody>{extras.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td>{money.format(r.monthlyPrice)}</td><td>{r.description}</td></tr>)}</tbody>
        </table>
      </div>
    </ContentSection>
    <TextSections sections={[enterprise]} tint />
    <Comparison />
    <Guarantees />
    <Faq {...pricesFaq} />
  </ContentPage>;
}
