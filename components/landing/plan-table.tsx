import { plans } from "./offer";
import { featureMatrix, planTable as copy } from "@/lib/content/prezzi";

/** Differenze fra Micro, PMI e PMI Plus, generate da offer.ts. Vive solo su /prezzi#piani. */
export function PlanTable() {
  return (
    <section className="section" id={copy.id} aria-labelledby="piani-title">
      <div className="shell">
        <h2 id="piani-title">{copy.title}</h2>
        <div className="table-scroll plan-table" tabIndex={0} role="region" aria-labelledby="piani-title">
          <table>
            <caption className="sr-only">{copy.title}</caption>
            <thead><tr><th scope="col">{copy.column}</th>{plans.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr></thead>
            <tbody>{featureMatrix.map(({ label, cells }) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, i) => <td key={plans[i].name}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
