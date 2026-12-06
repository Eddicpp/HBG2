import { DemoLink, TrialLink } from "./shared";
import { homeCopy } from "@/lib/content/home";

/** Chiusura comune a tutte le pagine. `section` resta il valore che gli eventi analytics registrano già per pagina. */
export function FinalCta({ section = "contatti" }: { section?: string }) {
  return (
    <section className="final-cta" id={section === "contatti" ? "contatti" : undefined} aria-labelledby="inizia-title">
      <div className="shell">
        <p className="eyebrow">{homeCopy.finalEyebrow}</p>
        <h2 id="inizia-title">{homeCopy.finalTitle}</h2>
        <p className="final-description">{homeCopy.finalDescription}</p>
        <div className="button-group"><TrialLink section={section} /><DemoLink section={section} /></div>
      </div>
    </section>
  );
}
