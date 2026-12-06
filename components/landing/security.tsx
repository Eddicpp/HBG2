import { SectionHeading } from "./shared";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { securityCopy as copy, securityItems } from "@/lib/content/sicurezza";
import type { ReactNode } from "react";

export function Security({ children }: { children?: ReactNode }) {
  return (
    <section className="section" id="sicurezza" aria-labelledby="sicurezza-title">
      <div className="shell split-section security-layout">
        <SectionHeading label={copy.eyebrow} id="sicurezza-title" title={copy.title} description={copy.intro} />
        <div className="security-list">{securityItems.filter(({ confirmed }) => SHOW_PLACEHOLDERS || confirmed).map(({ title, confirmed, pending }) => <div key={title}><h3>{title}</h3><p>{[confirmed, SHOW_PLACEHOLDERS && pending].filter(Boolean).join(" ")}</p></div>)}</div>
      </div>
      {children && <div className="shell">{children}</div>}
    </section>
  );
}
