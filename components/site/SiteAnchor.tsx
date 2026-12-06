import type { ComponentProps } from "react";
import { siteCopy } from "@/lib/content/site";

export function SiteAnchor({ href, children, ...props }: ComponentProps<"a">) {
  const url = href && URL.canParse(href) ? new URL(href) : null;
  const external = url && ["https:", "http:"].includes(url.protocol) && ["www.cashking.biz", "cashking.biz"].includes(url.hostname);
  return external
    ? <a {...props} href={href} rel="noopener" target="_blank"><span>{children} <small>{siteCopy.externalNote}</small></span></a>
    : <a {...props} href={href}>{children}</a>;
}
