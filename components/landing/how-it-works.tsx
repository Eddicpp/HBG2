import { SectionHeading } from "./shared";
import { homeSteps, stepCopy } from "@/lib/content/come-funziona";
import type { ReactNode } from "react";

export function HowItWorks({ steps = homeSteps, title = stepCopy.heading, children }: { steps?: readonly { title: string; text: string }[]; title?: string; children?: ReactNode }) {
  return (
    <section className="section section-tint" aria-labelledby="come-funziona">
      <div className="shell">
        <SectionHeading label={stepCopy.label} id="come-funziona" title={title} />
        <ol className="timeline" role="list">
          {steps.map(({ title, text }, index) => <li key={title}><div className="step-marker"><span className="sr-only">{stepCopy.step}</span><span className="step-number">0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
        {children}
      </div>
    </section>
  );
}
