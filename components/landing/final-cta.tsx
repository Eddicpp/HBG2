import { DemoLink, TrialLink } from "./shared";
import { homeCopy } from "@/lib/content/home";

export function FinalCta() {
  return (
    <section className="final-cta" id="contatti" aria-labelledby="inizia-title">
      <div className="shell">
        <p className="eyebrow">{homeCopy.finalEyebrow}</p>
        <h2 id="inizia-title">{homeCopy.finalTitle}</h2>
        <p className="final-description">{homeCopy.finalDescription}</p>
        <div className="button-group"><TrialLink section="contatti" /><DemoLink section="contatti" /></div>
      </div>
    </section>
  );
}
