import type { Metadata } from "next";
import type { SitePath } from "./site";
import { company } from "./company";

export function pageMetadata({ path, title, description }: { path: SitePath | null; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: path === null ? undefined : { canonical: path },
    openGraph: { url: path ?? undefined, title, description, locale: "it_IT", type: "website", siteName: company.brand },
  };
}
