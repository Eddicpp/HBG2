import { Check } from "lucide-react";
import { pricingCopy as copy } from "@/lib/content/offer";
import { plans } from "./offer";
import type { ReactNode } from "react";
import { SectionHeading, TrialLink } from "./shared";

type PlanCard = (typeof plans)[number] & { highlights?: readonly string[] };

export function Pricing({ data = plans, children }: { data?: readonly PlanCard[]; children?: ReactNode }) {
  return (
    <section className="section section-tint" id="prezzi" aria-labelledby="prezzi-title">
      <div className="shell">
        <SectionHeading label={copy.eyebrow} id="prezzi-title" title={copy.heading} />
        <div className="price-grid">
          {data.map((plan) => (
            <article className={`price-column${plan.featured ? " price-featured" : ""}`} key={plan.name}>
              <div className="price-heading"><h3>{plan.name}</h3>{plan.featured && <span className="popular">{copy.featured}</span>}</div>
              <p className="price"><strong>{plan.price} {copy.currency}</strong><span>{copy.monthly}</span></p>
              <p className="tax">{copy.tax}</p>
              {plan.highlights && <p className="body-copy">{plan.audience}</p>}
              {plan.launchPrice !== null && <p className="tax">{copy.launch(plan.launchPrice)}</p>}
              <ul className="plan-features">
                <li>{copy.movements(plan.monthlyMovements)}</li><li>{copy.accounts(plan.accounts)}</li><li>{copy.users(plan.users)}</li>
              </ul>
              {plan.highlights && <ul className="content-list plan-highlights">{plan.highlights.map((s) => <li key={s}>{s}</li>)}</ul>}
              <TrialLink section="prezzi" />
            </article>
          ))}
        </div>
        <div className="pricing-notes"><p><Check size={18} aria-hidden="true" />{copy.trial}</p><p>{copy.discount}</p></div>
        {children}
      </div>
    </section>
  );
}
