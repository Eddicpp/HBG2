import { menuLabels, routeLabels as label, type routeGroups } from "./content/site";

export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://hbg2-psi.vercel.app");

export type RouteGroup = keyof typeof routeGroups;

/**
 * group: colonna del footer e menu a tendina in alto in cui compare la pagina.
 * menu: "top" = voce diretta nella barra in alto; "item" = voce del menu a tendina del suo gruppo; null = solo footer.
 * published: false finché la pagina non esiste (resta fuori da menu, footer e sitemap).
 */
type RouteOptions = { group?: RouteGroup; menu?: "top" | "item"; published?: boolean; menuLabel?: string };

function route<P extends string>(path: P, label: string, { group, menu, published = false, menuLabel }: RouteOptions = {}) {
  return { path, label, group: group ?? null, menu: menu ?? null, published, menuLabel: menuLabel ?? label };
}

// L'ordine qui è l'ordine nei menu a tendina e nelle colonne del footer. La 404 non è un URL pubblico.
export const siteRoutes = [
  route("/", label.home, { published: true }),

  // Prodotto
  route("/funzioni", label.features, { group: "product", menu: "item", published: true, menuLabel: menuLabels.allFeatures }),
  route("/funzioni/tesoreria-previsionale", label.forecast, { group: "product", menu: "item", published: true }),
  route("/funzioni/scadenziario", label.schedule, { group: "product", menu: "item", published: true }),
  route("/funzioni/riconciliazione-bancaria", label.reconciliation, { group: "product", menu: "item", published: true }),
  route("/funzioni/iva-e-f24", label.vat, { group: "product", menu: "item", published: true }),
  route("/funzioni/accesso-commercialista", label.accountant, { group: "product", menu: "item", published: true }),
  route("/come-funziona", label.onboarding, { group: "product", menu: "item", published: true }),
  route("/prezzi", label.pricing, { group: "product", menu: "top", published: true }),
  route("/sicurezza", label.security, { group: "product", menu: "item", published: true }),
  route("/banche-e-integrazioni", label.integrations, { group: "product", menu: "item" }),

  // Per chi
  route("/per-chi-e", label.audience, { group: "audience", menu: "item", published: true, menuLabel: menuLabels.audience }),
  route("/da-excel", label.excel, { group: "audience", menu: "item", published: true }),
  route("/studi-e-associazioni", label.studios, { group: "audience", menu: "item", published: true }),
  route("/ets", label.ets, { group: "audience", menu: "item", published: true }),

  // Risorse
  route("/risorse", label.resources, { group: "resources", menu: "item", published: true }),
  route("/academy", label.academy, { group: "resources", menu: "item", published: true }),
  route("/faq", label.faq, { group: "resources", menu: "item", published: true, menuLabel: menuLabels.faq }),
  route("/scadenze-16-2027.ics", label.calendar, { group: "resources", published: true }),
  route("/risorse/acconto-iva-2026", label.advanceVat),
  route("/risorse/modello-previsione-8-settimane", label.template),
  route("/risorse/adeguati-assetti", label.governance),
  route("/risorse/interessi-di-mora", label.interest),
  route("/risorse/glossario", label.glossary),
  route("/risorse/modello-sollecito", label.reminder),

  // Azienda
  route("/chi-siamo", label.about, { group: "company", published: true }),
  route("/contatti", label.contacts, { group: "company", menu: "top", published: true }),
  route("/privacy", label.privacy, { group: "company", published: true }),
  route("/cookie", label.cookie, { group: "company", published: true }),
  route("/termini", label.terms, { group: "company", published: true }),
  route("/dpa", label.dpa, { group: "company", published: true }),
  route("/nda", label.nda, { group: "company", published: true }),
];

export type SiteRoute = (typeof siteRoutes)[number];
export type SitePath = SiteRoute["path"];

/** File statici elencati tra le route (es. il calendario .ics): non sono pagine. */
export const isFile = (path: string) => /\.[a-z0-9]+$/i.test(path);

/** Pagine figlie: /funzioni/scadenziario → /funzioni. */
export const parentPath = (path: string) => path.split("/").slice(0, -1).join("/") || "/";
