import { Brand } from "./shared";
import { SiteAnchor } from "@/components/site/SiteAnchor";
import { company } from "@/lib/company";
import { PRIVACY_URL } from "@/lib/config";
import { footerGroups, siteCopy as copy } from "@/lib/content/site";
import { siteRoutes, type SitePath } from "@/lib/site";

const externalLinks: Partial<Record<SitePath, string>> = {
  "/privacy": PRIVACY_URL ?? "https://cashking.biz/privacy",
  "/termini": "https://cashking.biz/termini",
  "/dpa": "https://cashking.biz/dpa",
  "/nda": "https://cashking.biz/nda",
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Brand />
        <nav aria-label={copy.footerNavigation}>
          {Object.entries(footerGroups).map(([group, heading]) => {
            const links = siteRoutes.flatMap((route) => {
              const href = route.published ? route.path : externalLinks[route.path];
              return route.footerGroup === group && href ? [<SiteAnchor key={route.path} href={href}>{route.label}</SiteAnchor>] : [];
            });
            return links.length > 0 && <div key={group}><strong>{heading}</strong><div className="footer-links">{links}</div></div>;
          })}
        </nav>
        <address>
          {company.brand} {copy.serviceBy} {company.legalName} · {company.address.street}, {company.address.postalCode} {company.address.city} ({company.address.district}) · {copy.vat} {company.vatNumber} · <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>
        </address>
        <small>{copy.copyright} {company.legalName}</small>
      </div>
    </footer>
  );
}
