import Link from "next/link";
import { routeHref } from "@/components/landing/navigation";
import { PageHeader } from "@/components/site/PageHeader";
import { DEMO_ANCHOR } from "@/lib/config";
import { notFoundCopy as copy } from "@/lib/content/site";
import { pageMetadata } from "@/lib/seo";
import { siteRoutes, type SitePath } from "@/lib/site";

export const metadata = pageMetadata({ path: null, title: copy.title, description: copy.intro });

const recoveryPaths: SitePath[] = ["/", "/funzioni", "/prezzi", "/contatti"];

export default function NotFound() {
  return (
    <main id="contenuto" tabIndex={-1}>
      <div className="section shell">
        <PageHeader path={null} eyebrow={copy.eyebrow} title={copy.heading} intro={copy.intro} />
        <div className="button-group">
          {siteRoutes.filter((route) => recoveryPaths.includes(route.path)).map((route) => {
            const href = routeHref(route, route.path === "/contatti" ? DEMO_ANCHOR : undefined);
            return href && <Link key={route.path} className={`button button-${route.path === "/" ? "primary" : "secondary"}`} href={href}>{route.label}</Link>;
          })}
        </div>
      </div>
    </main>
  );
}
