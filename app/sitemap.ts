import type { MetadataRoute } from "next";
import { SITE_URL, siteRoutes } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes.filter(({ published }) => published).map(({ path }) => ({ url: new URL(path, SITE_URL).href }));
}
