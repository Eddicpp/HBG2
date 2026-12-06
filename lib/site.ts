import { routeLabels as label, type footerGroups } from "./content/site";

export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://hbg2-psi.vercel.app");

type NavPlacement = "brand" | "main" | "submenu" | null;
type FooterGroup = keyof typeof footerGroups | null;

function route<P extends string>(path: P, label: string, nav: NavPlacement, footerGroup: FooterGroup, published = false) {
  return { path, label, nav, footerGroup, published };
}

// Main navigation follows the order of the catalogue. The 404 is not a public URL.
export const siteRoutes = [
  route("/", label.home, "brand", null, true),
  route("/funzioni", label.features, "main", "product", true),
  route("/funzioni/tesoreria-previsionale", label.forecast, "submenu", null, true),
  route("/funzioni/scadenziario", label.schedule, "submenu", null, true),
  route("/funzioni/riconciliazione-bancaria", label.reconciliation, "submenu", null, true),
  route("/funzioni/iva-e-f24", label.vat, "submenu", null, true),
  route("/funzioni/accesso-commercialista", label.accountant, "submenu", null, true),
  route("/come-funziona", label.onboarding, "main", "product", true),
  route("/per-chi-e", label.audience, null, "audience", true),
  route("/prezzi", label.pricing, "main", "product", true),
  route("/sicurezza", label.security, "main", "product", true),
  route("/da-excel", label.excel, null, "audience", true),
  route("/studi-e-associazioni", label.studios, "main", "audience", true),
  route("/risorse", label.resources, null, "resources", true),
  route("/faq", label.faq, "main", "resources", true),
  route("/chi-siamo", label.about, null, "company", true),
  route("/contatti", label.contacts, "main", "company", true),
  route("/ets", label.ets, null, "audience", true),
  route("/scadenze-16-2027.ics", label.calendar, null, "resources", true),
  route("/risorse/acconto-iva-2026", label.advanceVat, null, null),
  route("/privacy", label.privacy, null, "company"),
  route("/cookie", label.cookie, null, "company"),
  route("/termini", label.terms, null, "company"),
  route("/dpa", label.dpa, null, "company"),
  route("/nda", label.nda, null, "company"),
  route("/banche-e-integrazioni", label.integrations, null, "product"),
  route("/risorse/modello-previsione-8-settimane", label.template, null, null),
  route("/risorse/adeguati-assetti", label.governance, null, null),
  route("/risorse/interessi-di-mora", label.interest, null, null),
  route("/risorse/glossario", label.glossary, null, null),
  route("/risorse/modello-sollecito", label.reminder, null, null),
];

export type SiteRoute = (typeof siteRoutes)[number];
export type SitePath = SiteRoute["path"];
