import Link from "next/link";
import { notFoundCopy, routeLabels, siteCopy } from "@/lib/content/site";
import { siteRoutes, type SitePath } from "@/lib/site";

export function Breadcrumb({ path }: { path: SitePath | null }) {
  if (path === "/") return null;
  const ancestors = siteRoutes.filter((r) => r.path !== "/" && path?.startsWith(`${r.path}/`));
  const current = siteRoutes.find((r) => r.path === path);
  return (
    <nav className="breadcrumb" aria-label={siteCopy.breadcrumb}>
      <ol>
        <li><Link href="/">{routeLabels.home}</Link></li>
        {ancestors.map((r) => <li key={r.path}>{r.published ? <Link href={r.path}>{r.label}</Link> : r.label}</li>)}
        <li aria-current="page">{current?.label ?? notFoundCopy.label}</li>
      </ol>
    </nav>
  );
}
