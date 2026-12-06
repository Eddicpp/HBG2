import Link from "next/link";
import type { ReactNode } from "react";
import { routeHref } from "@/components/landing/navigation";
import { siteCopy } from "@/lib/content/site";
import { siteRoutes, type SitePath } from "@/lib/site";
import { PageHeader } from "./PageHeader";
import { SiteAnchor } from "./SiteAnchor";

type PageIntro = { path: SitePath; heading: string; description: string; intro?: string };

export function ContentPage({ page, children }: { page: PageIntro; children: ReactNode }) {
  const route = siteRoutes.find((r) => r.path === page.path);
  if (!route) throw new Error(`Missing route: ${page.path}`);
  return <main id="contenuto" tabIndex={-1}>
    <div className="section shell">
      <PageHeader path={page.path} eyebrow={route.label} title={page.heading} intro={page.intro ?? page.description} />
    </div>
    {children}
  </main>;
}

export function ContentSection({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return <section className="section shell content-section" id={id}><h2>{title}</h2>{children}</section>;
}

export function TextSections({ sections }: { sections: readonly { title: string; text: string; id?: string }[] }) {
  return sections.map(({ title, text, id }) => <ContentSection key={title} title={title} id={id}><p className="body-copy">{text}</p></ContentSection>);
}

export function RelatedLinks({ paths }: { paths: readonly SitePath[] }) {
  const links = paths.flatMap((path) => {
    const route = siteRoutes.find((r) => r.path === path);
    const href = route && routeHref(route);
    return href && route ? [{ href, label: route.label }] : [];
  });
  if (!links.length) return null;
  return <nav className="section shell button-group" aria-label={siteCopy.related}>
    {links.map(({ href, label }) => href.endsWith(".ics") || href.startsWith("http")
      ? <SiteAnchor key={href} className="button button-secondary" href={href} download={href.endsWith(".ics") || undefined}>{label}</SiteAnchor>
      : <Link key={href} className="button button-secondary" href={href}>{label}</Link>)}
  </nav>;
}

export function MoreLink({ path, label = siteCopy.more }: { path: SitePath; label?: string }) {
  const route = siteRoutes.find((r) => r.path === path && r.published);
  return route && <Link href={path} className="more-link button button-secondary">{label}<span className="sr-only">: {route.label}</span></Link>;
}
