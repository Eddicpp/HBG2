import { Brand } from "./shared";
import { SiteAnchor } from "@/components/site/SiteAnchor";
import { company, registeredOffice } from "@/lib/company";
import { footerColumns } from "./navigation";
import { siteCopy as copy } from "@/lib/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Brand />
        <nav className="footer-columns" aria-label={copy.footerNavigation}>
          {footerColumns.map(({ id, label, links }) => (
            <div key={id}>
              <p className="footer-heading">{label}</p>
              <ul className="footer-links">{links.map(({ href, label }) => (
                <li key={href}><SiteAnchor href={href} download={href.endsWith(".ics") || undefined}>{label}</SiteAnchor></li>
              ))}</ul>
            </div>
          ))}
        </nav>
        <address>
          {company.brand} {copy.serviceBy} {company.legalName} · {registeredOffice} · {copy.vat} {company.vatNumber} · <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>
        </address>
        <small>{copy.copyright} {company.legalName}</small>
      </div>
    </footer>
  );
}
