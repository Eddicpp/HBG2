import Link from "next/link";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "./shared";
import { TrackedFaq, TrackedLink } from "./TrackedLink";
import { DEMO_ANCHOR, SHOW_PLACEHOLDERS } from "@/lib/config";
import { faqCopy as copy, homeGroups, type FaqGroup } from "@/lib/content/faq";
import type { ReactNode } from "react";

export function Faq({ groups = homeGroups, title = copy.heading, children }: { groups?: readonly FaqGroup[]; title?: string; children?: ReactNode }) {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="shell split-section faq-layout">
        <SectionHeading label={copy.label} id="faq-title" title={title} description={copy.description} />
        <div>{groups.map(({ title, questions }) => <div className="faq-group" key={title ?? questions[0]?.question}>
          {title && <h2 className="faq-group-title">{title}</h2>}
          <TrackedFaq>
          {questions.map(({ question, answer, pending, demo, link }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>
                {answer}
                {SHOW_PLACEHOLDERS && pending && ` ${pending}`}
                {link && <> <Link className="underline underline-offset-4" href={link.href}>{link.label}</Link></>}
                {(pending || demo) && <> <TrackedLink className="underline underline-offset-4" href={DEMO_ANCHOR} section="faq" label={copy.demo}>{copy.demo}</TrackedLink></>}
              </AccordionContent>
            </AccordionItem>
          ))}
          </TrackedFaq>
        </div>)}</div>
      </div>
      {children && <div className="shell">{children}</div>}
    </section>
  );
}
