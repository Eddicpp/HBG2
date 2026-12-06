import type { MetadataRoute } from "next";
import { SITE_URL, isFile, siteRoutes } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes.filter(({ path, published }) => published && !isFile(path)).map(({ path }) => ({ url: new URL(path, SITE_URL).href }));
}
