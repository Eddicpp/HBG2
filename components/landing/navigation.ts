import { siteRoutes, type SitePath, type SiteRoute } from "@/lib/site";
import { PRIVACY_URL } from "@/lib/config";

export const legalSources: Partial<Record<SitePath, string>> = {
  "/privacy": PRIVACY_URL ?? "https://cashking.biz/privacy",
  "/termini": "https://cashking.biz/termini",
  "/dpa": "https://cashking.biz/dpa",
  "/nda": "https://cashking.biz/nda",
};

const sectionFallbacks: Partial<Record<SitePath, string>> = {
  "/funzioni": "/#funzioni",
  "/prezzi": "/#prezzi",
  "/sicurezza": "/#sicurezza",
  "/faq": "/#faq",
  "/da-excel": "/#excel",
};

export function routeHref(route: SiteRoute, fallback = sectionFallbacks[route.path] ?? legalSources[route.path]) {
  return route.published ? route.path : fallback;
}

export const navigation = siteRoutes.flatMap((route) => {
  const href = routeHref(route);
  return route.nav === "main" && href ? [{ label: route.label, href }] : [];
});
