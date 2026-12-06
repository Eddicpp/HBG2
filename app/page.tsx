import { Audience } from "@/components/landing/audience";
import { CashSimulator } from "@/components/landing/CashSimulator";
import { Comparison } from "@/components/landing/comparison";
import { Excel } from "@/components/landing/excel";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Invoice } from "@/components/landing/invoice";
import { Pricing } from "@/components/landing/pricing";
import { Problem } from "@/components/landing/problem";
import { Security } from "@/components/landing/security";
import { Testimonials } from "@/components/landing/testimonials";
import { MoreLink } from "@/components/site/ContentPage";

import { siteCopy } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/", title: siteCopy.homeTitle, description: siteCopy.homeDescription });

export default function Page() {
  return (
    <main id="contenuto" tabIndex={-1}>
      <Hero />
      <Problem />
      <HowItWorks><MoreLink path="/come-funziona" /></HowItWorks>
      <CashSimulator />
      <Features><MoreLink path="/funzioni" /></Features>
      <Invoice />
      <Excel><MoreLink path="/da-excel" /></Excel>
      <Audience><MoreLink path="/per-chi-e" /></Audience>
      <Comparison />
      <Pricing><MoreLink path="/prezzi" /></Pricing>
      <Security><MoreLink path="/sicurezza" /></Security>
      <Testimonials />
      <Faq><MoreLink path="/faq" label={siteCopy.allQuestions} /></Faq>
      <FinalCta />
    </main>
  );
}
