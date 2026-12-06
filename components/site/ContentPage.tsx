import Link from "next/link";
import type { ReactNode } from "react";
import { FinalCta } from "@/components/landing/final-cta";
import { routeHref } from "@/components/landing/navigation";
import { siteCopy } from "@/lib/content/site";
import { isFile, parentPath, siteRoutes, type SitePath } from "@/lib/site";
import { PageHeader } from "./PageHeader";
import { SiteAnchor } from "./SiteAnchor";

type PageIntro = { path: SitePath; heading: string; description: string; intro?: string };

/** Valore `section` degli eventi analytics: l'ultimo pezzo del path, come prima del riordino. */
const sectionOf = (path: string) => path.split("/").pop() || "home";

/**
 * Struttura comune delle pagine interne:
 * intestazione → contenuto → blocco "continua" (altre funzioni + pagine vicine) → chiusura con le due CTA.
 */
export function ContentPage({ page, children, related = [], cta = true }: { page: PageIntro; children: ReactNode; related?: readonly SitePath[]; cta?: boolean }) {
  const route = siteRoutes.find((r) => r.path === page.path);
  if (!route) throw new Error(`Missing route: ${page.path}`);
  return <main id="contenuto" tabIndex={-1}>
    <div className="shell page-top">
      <PageHeader path={page.path} eyebrow={route.label} title={page.heading} intro={page.intro ?? page.description} />
    </div>
    {children}
    <ContinueLinks path={page.path} related={related} />
    {cta && <FinalCta section={sectionOf(page.path)} />}
  </main>;
}

export function ContentSection({ title, id, children, tint }: { title: string; id?: string; children: ReactNode; tint?: boolean }) {
  return <section className={`section content-section${tint ? " section-tint" : ""}`} id={id}><div className="shell"><h2>{title}</h2>{children}</div></section>;
}

type TextBlock = { title: string; text: string; id?: string };

/** Più blocchi di testo brevi in un'unica sezione, con un'anteprima del prodotto accanto (se c'è). */
export function TextSections({ sections, aside, tint }: { sections: readonly TextBlock[]; aside?: ReactNode; tint?: boolean }) {
  return <section className={`section${tint ? " section-tint" : ""}`}>
    <div className={`shell content-body${aside ? " has-aside" : ""}`}>
      <div className="text-blocks">{sections.map(({ title, text, id }) => (
        <div key={title} id={id} className="text-block"><h2>{title}</h2><p className="body-copy">{text}</p></div>
      ))}</div>
      {aside && <div className="content-aside">{aside}</div>}
    </div>
  </section>;
}

function linkFor(path: SitePath) {
  const route = siteRoutes.find((r) => r.path === path);
  const href = route && routeHref(route);
  return href && route ? { href, label: route.label } : null;
}

function LinkList({ links }: { links: { href: string; label: string }[] }) {
  return <ul className="link-list">{links.map(({ href, label }) => <li key={href}>
    {isFile(href) || href.startsWith("http")
      ? <SiteAnchor href={href} download={isFile(href) || undefined}>{label}</SiteAnchor>
      : <Link href={href}>{label}</Link>}
  </li>)}</ul>;
}

/**
 * Fondo pagina, prima della CTA. Sotto /funzioni/* mostra le altre funzioni;
 * poi le pagine vicine per argomento (quelle non ancora pubblicate vengono saltate).
 */
function ContinueLinks({ path, related }: { path: SitePath; related: readonly SitePath[] }) {
  const parent = parentPath(path);
  const siblings = path.startsWith("/funzioni/")
    ? siteRoutes.filter((r) => r.published && r.path !== path && parentPath(r.path) === parent).map(({ path, label }) => ({ href: path, label }))
    : [];
  const links = related.flatMap((p) => linkFor(p) ?? []);
  if (!siblings.length && !links.length) return null;
  return <div className="section shell continue-links">
    {siblings.length > 0 && <nav aria-labelledby="altre-funzioni">
      <h2 className="related-title" id="altre-funzioni">{siteCopy.otherFeatures}</h2>
      <LinkList links={[...siblings, { href: parent, label: siteCopy.allFeatures }]} />
    </nav>}
    {links.length > 0 && <nav aria-labelledby="approfondire">
      <h2 className="related-title" id="approfondire">{siteCopy.related}</h2>
      <LinkList links={links} />
    </nav>}
  </div>;
}

export function MoreLink({ path, label = siteCopy.more }: { path: SitePath; label?: string }) {
  const route = siteRoutes.find((r) => r.path === path && r.published);
  return route && <Link href={path} className="more-link button button-secondary">{label}<span className="sr-only">: {route.label}</span></Link>;
}
