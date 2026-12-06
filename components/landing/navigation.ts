import { siteRoutes, type RouteGroup, type SitePath, type SiteRoute } from "@/lib/site";
import { officialLegalUrls } from "@/lib/content/legale";
import { routeGroups } from "@/lib/content/site";

export const legalSources: Partial<Record<SitePath, string>> = officialLegalUrls;

/** Link di una route: la pagina se è pubblicata, altrimenti il fallback (testo legale su cashking.biz) o niente. */
export function routeHref(route: SiteRoute, fallback = legalSources[route.path]) {
  return route.published ? route.path : fallback;
}

export type MenuLink = { kind: "link"; href: string; label: string; child: boolean };
export type MenuGroup = { kind: "group"; id: RouteGroup; label: string; items: MenuLink[] };

const toLink = (route: SiteRoute): MenuLink => ({ kind: "link", href: route.path, label: route.menuLabel, child: route.path.startsWith("/funzioni/") });

function group(id: RouteGroup): MenuGroup[] {
  const items = siteRoutes.filter((r) => r.group === id && r.menu === "item" && r.published).map(toLink);
  return items.length ? [{ kind: "group", id, label: routeGroups[id], items }] : [];
}

function top(path: SitePath): MenuLink[] {
  const route = siteRoutes.find((r) => r.path === path && r.menu === "top" && r.published);
  return route ? [toLink(route)] : [];
}

/** Barra in alto: Prodotto ▾ · Per chi ▾ · Prezzi · Risorse ▾ · Contatti. */
export const headerMenu: (MenuGroup | MenuLink)[] = [
  ...group("product"),
  ...group("audience"),
  ...top("/prezzi"),
  ...group("resources"),
  ...top("/contatti"),
];

/** Colonne del footer: stessi gruppi del menu, con tutte le pagine pubblicate del gruppo. */
export const footerColumns = (Object.keys(routeGroups) as RouteGroup[]).map((id) => ({
  id,
  label: routeGroups[id],
  links: siteRoutes.flatMap((route) => {
    const href = route.group === id ? routeHref(route) : undefined;
    return href ? [{ href, label: route.label }] : [];
  }),
})).filter((column) => column.links.length > 0);
