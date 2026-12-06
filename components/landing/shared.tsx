import { ArrowRight } from "lucide-react";
import { DEMO_ANCHOR, TRIAL_URL, withLandingUtm } from "@/lib/config";
import { company } from "@/lib/company";
import { siteCopy as copy } from "@/lib/content/site";
import { NavLink } from "@/components/site/NavLink";
import { BrandMark } from "./brand-mark";
import { TrackedLink } from "./TrackedLink";

export function Brand() {
  return (
    <NavLink href="/" className="brand">
      <BrandMark size={34} className="brand-icon" />
      <span className="brand-text"><strong>{company.brand}</strong><small>{copy.tagline}</small></span>
    </NavLink>
  );
}

export function TrialLink({ section, label = copy.trial }: { section: string; label?: string }) {
  return <TrackedLink className="button button-primary" href={withLandingUtm(TRIAL_URL, section)} section={section} label={label}>{label}</TrackedLink>;
}

export function DemoLink({ section, label = copy.demo }: { section: string; label?: string }) {
  return <TrackedLink className="button button-secondary" href={DEMO_ANCHOR} section={section} label={label}>{label} <ArrowRight size={17} aria-hidden="true" /></TrackedLink>;
}

export function SectionHeading({ label, title, description, id }: { label: string; title: string; description?: string; id: string }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2>{description && <p className="section-intro">{description}</p>}</div>;
}
