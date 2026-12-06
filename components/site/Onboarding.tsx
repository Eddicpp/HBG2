import { onboarding as copy } from "@/lib/content/come-funziona";
import { TrialLink } from "@/components/landing/shared";
import { ContentSection } from "./ContentPage";

export function Onboarding() {
  return <ContentSection id="onboarding" title={copy.title}>
    <div className="split-section">
      <div><h3>{copy.bring}</h3><ul className="content-list">{copy.items.map((s) => <li key={s}>{s}</li>)}</ul></div>
      <div><h3>{copy.agenda}</h3><ol className="content-list">{copy.activities.map((s) => <li key={s}>{s}</li>)}</ol>{copy.timing && <p>{copy.timing}</p>}</div>
    </div>
    <h3>{copy.end}</h3><p>{copy.outcome}</p>
    <h3>{copy.who}</h3><p>{copy.participants}</p>{copy.guest && <p>{copy.guest}</p>}
    <TrialLink section="onboarding" label={copy.trial} />
  </ContentSection>;
}
