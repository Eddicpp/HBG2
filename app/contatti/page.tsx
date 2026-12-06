import Link from "next/link";
import { DemoForm } from "@/components/landing/DemoForm";
import { ContentPage } from "@/components/site/ContentPage";
import { company, registeredOffice } from "@/lib/company";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { contactCopy as copy, demoCopy, page } from "@/lib/content/contatti";
import { routeLabels, siteCopy } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

// Il modulo demo è il motivo per cui si arriva qui (tutte le CTA "demo" puntano a #demo): sta in alto, i contatti accanto.
export default function Page() {
  return <ContentPage page={page} cta={false}>
    <div className="section">
      <div className="shell contact-layout">
        <section id="demo" className="contact-form" tabIndex={-1} aria-labelledby="demo-title">
          <h2 id="demo-title">{demoCopy.title}</h2>
          <DemoForm />
        </section>
        <aside className="contact-aside" aria-labelledby="altri-contatti">
          <h2 id="altri-contatti">{copy.ways}</h2>
          <dl className="contact-list">
            <div><dt>{copy.support}</dt><dd><a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a></dd></div>
            <div><dt>{copy.privacy}</dt><dd><a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a></dd></div>
            {(company.phone || SHOW_PLACEHOLDERS) && <div><dt>{copy.phone}</dt><dd>{company.phone ?? siteCopy.pending}</dd></div>}
            {(company.supportHours || SHOW_PLACEHOLDERS) && <div><dt>{copy.hours}</dt><dd>{company.supportHours ?? siteCopy.pending}</dd></div>}
            {(company.responseTime || SHOW_PLACEHOLDERS) && <div><dt>{copy.response}</dt><dd>{company.responseTime ?? siteCopy.pending}</dd></div>}
            <div><dt>{copy.onboarding}</dt><dd>{copy.onboardingText} <Link href="/come-funziona#onboarding">{routeLabels.onboarding}</Link></dd></div>
            <div><dt>{copy.office}</dt><dd>{company.legalName} · {registeredOffice}</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  </ContentPage>;
}
