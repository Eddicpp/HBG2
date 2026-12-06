import { Check, X } from "lucide-react";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { company } from "@/lib/company";
import { comparisonCopy as copy, comparisonRows } from "@/lib/content/comparison";
import { siteCopy } from "@/lib/content/site";
import { SectionHeading } from "./shared";

type ExcelComparison = { title: string; rows: readonly { excel: string; cashking: string }[] };

export function Comparison({ excelOnly }: { excelOnly?: ExcelComparison }) {
  const showPlatforms = !excelOnly && SHOW_PLACEHOLDERS;
  return (
    <section className="section" aria-labelledby="confronto">
      <div className="shell">
        <SectionHeading label={copy.eyebrow} id="confronto" title={excelOnly?.title ?? copy.heading} />
        <div className={`table-scroll${showPlatforms ? "" : " table-compact"}`} tabIndex={showPlatforms ? 0 : undefined} role="region" aria-label={copy.region}>
          <table>
            <caption className="sr-only">{showPlatforms ? copy.fullCaption : copy.caption}</caption>
            <thead><tr>{!excelOnly && <th scope="col">{copy.subject}</th>}<th scope="col">{copy.excel}</th>{showPlatforms && <th scope="col">{copy.platforms} <small>{copy.platformDetail}</small></th>}<th scope="col">{company.brand} <small>{siteCopy.tagline}</small></th></tr></thead>
            <tbody>{excelOnly ? excelOnly.rows.map((r) => (
              <tr key={r.excel}><td>{r.excel}</td><td>{r.cashking}</td></tr>
            )) : comparisonRows.map(({ label, excel, cashking, mark }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{mark === "no" && <X size={16} className="table-mark" aria-hidden="true" />}{excel ?? (SHOW_PLACEHOLDERS ? copy.license : null)}</td>
                {showPlatforms && <td>{copy.pending}</td>}
                <td>{mark === "no" ? <X size={16} className="table-mark" aria-hidden="true" /> : mark === "yes" && <Check size={16} className="table-mark" aria-hidden="true" />}{cashking}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {showPlatforms && <p className="table-hint">{copy.hint}</p>}
      </div>
    </section>
  );
}
