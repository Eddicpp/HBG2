import { Check, X } from "lucide-react";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { company } from "@/lib/company";
import { comparisonCopy as copy, comparisonRows } from "@/lib/content/comparison";
import { siteCopy } from "@/lib/content/site";
import { SectionHeading } from "./shared";

export function Comparison() {
  return (
    <section className="section" aria-labelledby="confronto">
      <div className="shell">
        <SectionHeading label={copy.eyebrow} id="confronto" title={copy.heading} />
        <div className={`table-scroll${SHOW_PLACEHOLDERS ? "" : " table-compact"}`} tabIndex={SHOW_PLACEHOLDERS ? 0 : undefined} role="region" aria-label={copy.region}>
          <table>
            <caption className="sr-only">{SHOW_PLACEHOLDERS ? copy.fullCaption : copy.caption}</caption>
            <thead><tr><th scope="col">{copy.subject}</th><th scope="col">{copy.excel}</th>{SHOW_PLACEHOLDERS && <th scope="col">{copy.platforms} <small>{copy.platformDetail}</small></th>}<th scope="col">{company.brand} <small>{siteCopy.tagline}</small></th></tr></thead>
            <tbody>{comparisonRows.map(({ label, excel, cashking, mark }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{mark === "no" && <X size={16} className="table-mark" aria-hidden="true" />}{excel ?? (SHOW_PLACEHOLDERS ? copy.license : null)}</td>
                {SHOW_PLACEHOLDERS && <td>{copy.pending}</td>}
                <td>{mark === "no" ? <X size={16} className="table-mark" aria-hidden="true" /> : mark === "yes" && <Check size={16} className="table-mark" aria-hidden="true" />}{cashking}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {SHOW_PLACEHOLDERS && <p className="table-hint">{copy.hint}</p>}
      </div>
    </section>
  );
}
