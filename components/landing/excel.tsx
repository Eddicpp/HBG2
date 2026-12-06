import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { excelHome as copy } from "@/lib/content/da-excel";
import { Schedule } from "./schedule";
import { SectionHeading } from "./shared";

export function Excel({ children }: { children?: ReactNode }) {
  return (
    <section className="section" aria-labelledby="excel">
      <div className="shell split-section excel-layout">
        <div>
          <SectionHeading label={copy.label} id="excel" title={copy.title} description={copy.intro} />
          <p className="excel-note"><Check size={18} aria-hidden="true" /> {copy.note}</p>
          {children}
        </div>
        <Schedule showTemplates />
      </div>
    </section>
  );
}
