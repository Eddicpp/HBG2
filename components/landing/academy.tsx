import type { ReactNode } from "react";
import { homeCopy as copy, video } from "@/lib/content/academy";
import CashKingExplainer from "./CashKingExplainer";
import { SectionHeading } from "./shared";

/** Home: l'Academy in breve, con il video; la pagina di riferimento è /academy. */
export function Academy({ children }: { children?: ReactNode }) {
  return (
    <section className="section" id="academy" aria-labelledby="academy-title">
      <div className="shell split-section">
        <div>
          <SectionHeading label={copy.label} id="academy-title" title={copy.heading} description={copy.description} />
          <p className="body-copy">{copy.text}</p>
          {children}
        </div>
        <CashKingExplainer video={video} className="" />
      </div>
    </section>
  );
}
