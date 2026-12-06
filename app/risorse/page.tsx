import { ContentPage, ContentSection } from "@/components/site/ContentPage";
import { SiteAnchor } from "@/components/site/SiteAnchor";
import { articles, guides, page, resourceCopy as copy } from "@/lib/content/risorse";
import { pageMetadata } from "@/lib/seo";
import { siteRoutes } from "@/lib/site";

export const metadata = pageMetadata(page);
const downloads = siteRoutes.filter((r) => r.published && (r.path === "/scadenze-16-2027.ics" || r.path === "/risorse/modello-previsione-8-settimane"));
const dateFormat = new Intl.DateTimeFormat("it-IT", { dateStyle: "long", timeZone: "UTC" });

export default function Page() {
  return <ContentPage page={page} related={["/faq", "/funzioni"]}>
    {downloads.length > 0 && <ContentSection title={copy.downloads}><ul className="link-list">{downloads.map((r) => <li key={r.path}><a href={r.path} download={r.path.endsWith(".ics") || undefined}>{r.label}</a></li>)}</ul></ContentSection>}
    <ContentSection title={copy.guides}>
      <ul className="resource-list">{guides.map((g) => <li key={g.url}><h3><SiteAnchor href={g.url}>{g.title}</SiteAnchor></h3><p>{g.text}</p></li>)}</ul>
    </ContentSection>
    <ContentSection title={copy.blog} tint>
      <ul className="resource-list">{articles.map((a) => <li key={a.slug}><h3><SiteAnchor href={`${copy.blogUrl}/${a.slug}`}>{a.title}</SiteAnchor></h3><time dateTime={a.date}>{dateFormat.format(new Date(a.date))}</time></li>)}</ul>
      <SiteAnchor className="more-link button button-secondary" href={copy.blogUrl}>{copy.all}</SiteAnchor>
    </ContentSection>
  </ContentPage>;
}
