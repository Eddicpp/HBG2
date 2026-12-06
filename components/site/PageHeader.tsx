import type { SitePath } from "@/lib/site";
import { Breadcrumb } from "./Breadcrumb";

export function PageHeader({ path, eyebrow, title, intro }: { path: SitePath | null; eyebrow: string; title: string; intro: string }) {
  return (
    <header className="section-heading page-header">
      <Breadcrumb path={path} />
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="section-intro">{intro}</p>
    </header>
  );
}
