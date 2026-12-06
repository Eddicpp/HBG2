import { siteRoutes, type SitePath, type SiteRoute } from "@/lib/site";

const sectionFallbacks: Partial<Record<SitePath, string>> = {
  "/funzioni": "/#funzioni",
  "/prezzi": "/#prezzi",
  "/sicurezza": "/#sicurezza",
  "/faq": "/#faq",
  "/da-excel": "/#excel",
};

export function routeHref(route: SiteRoute, fallback = sectionFallbacks[route.path]) {
  return route.published ? route.path : fallback;
}

export const navigation = siteRoutes.flatMap((route) => {
  const href = routeHref(route);
  return route.nav === "main" && href ? [{ label: route.label, href }] : [];
});
