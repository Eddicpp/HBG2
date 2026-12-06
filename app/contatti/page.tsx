import Link from "next/link";
import { DemoForm } from "@/components/landing/DemoForm";
import { DemoLink } from "@/components/landing/shared";
import { ContentPage, ContentSection } from "@/components/site/ContentPage";
import { company, registeredOffice } from "@/lib/company";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { contactCopy as copy, demoCopy, page } from "@/lib/content/contatti";
import { routeLabels, siteCopy } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    <ContentSection title={copy.ways}>
      <ul className="resource-list">
        <li><h3>{copy.demo}</h3><DemoLink section="contatti" /></li>
        <li><h3>{copy.support}</h3><a className="button button-secondary" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>
          {(company.phone || SHOW_PLACEHOLDERS) && <p>{copy.phone}: {company.phone ?? siteCopy.pending}</p>}
          {(company.supportHours || SHOW_PLACEHOLDERS) && <p>{copy.hours}: {company.supportHours ?? siteCopy.pending}</p>}
        </li>
        <li><h3>{copy.privacy}</h3><a className="button button-secondary" href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a></li>
      </ul>
    </ContentSection>
    <section className="section shell" id="demo" tabIndex={-1} aria-labelledby="demo-title">
      <h2 id="demo-title">{demoCopy.title}</h2><DemoForm />
    </section>
    {(company.responseTime || SHOW_PLACEHOLDERS) && <ContentSection title={copy.response}><p>{company.responseTime ?? siteCopy.pending}</p></ContentSection>}
    <ContentSection title={copy.onboarding}><p>{copy.onboardingText}</p><Link className="button button-secondary" href="/come-funziona#onboarding">{routeLabels.onboarding}</Link></ContentSection>
    <ContentSection title={copy.office}><p>{company.legalName} · {registeredOffice}</p></ContentSection>
  </ContentPage>;
}
