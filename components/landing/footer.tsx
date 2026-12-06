import { Brand } from "./shared";
import { SiteAnchor } from "@/components/site/SiteAnchor";
import { company, registeredOffice } from "@/lib/company";
import { legalSources } from "./navigation";
import { footerGroups, siteCopy as copy } from "@/lib/content/site";
import { siteRoutes } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Brand />
        <nav aria-label={copy.footerNavigation}>
          {Object.entries(footerGroups).map(([group, heading]) => {
            const links = siteRoutes.flatMap((route) => {
              const href = route.published ? route.path : legalSources[route.path];
              return route.footerGroup === group && href ? [<SiteAnchor key={route.path} href={href} download={href.endsWith(".ics") || undefined}>{route.label}</SiteAnchor>] : [];
            });
            return links.length > 0 && <div key={group}><strong>{heading}</strong><div className="footer-links">{links}</div></div>;
          })}
        </nav>
        <address>
          {company.brand} {copy.serviceBy} {company.legalName} · {registeredOffice} · {copy.vat} {company.vatNumber} · <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>
        </address>
        <small>{copy.copyright} {company.legalName}</small>
      </div>
    </footer>
  );
}
