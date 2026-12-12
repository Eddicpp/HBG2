import { Audience } from "@/components/landing/audience";
import { Academy } from "@/components/landing/academy";
import { CashSimulator } from "@/components/landing/CashSimulator";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/final-cta";
import { Guarantees } from "@/components/landing/guarantees";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Pricing } from "@/components/landing/pricing";
import { Problem } from "@/components/landing/problem";
import { Security } from "@/components/landing/security";
import { Testimonials } from "@/components/landing/testimonials";
import { MoreLink } from "@/components/site/ContentPage";

import { siteCopy } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/", title: siteCopy.homeTitle, description: siteCopy.homeDescription });

// La home è una panoramica: ogni blocco riassume una pagina e porta lì.
// Fattura (OCR) vive su /funzioni, Excel su /da-excel, il confronto su /prezzi.
export default function Page() {
  return (
    <main id="contenuto" tabIndex={-1}>
      <Hero />
      <Problem />
      <Features><MoreLink path="/funzioni" label={siteCopy.allFeatures} /></Features>
      <HowItWorks><MoreLink path="/come-funziona" /></HowItWorks>
      <Academy><MoreLink path="/academy" /></Academy>
      <CashSimulator />
      <Audience><MoreLink path="/per-chi-e" /></Audience>
      <Pricing><MoreLink path="/prezzi" /></Pricing>
      <Security><MoreLink path="/sicurezza" /></Security>
      <Guarantees />
      <Testimonials />
      <Faq><MoreLink path="/faq" label={siteCopy.allQuestions} /></Faq>
      <FinalCta />
    </main>
  );
}
