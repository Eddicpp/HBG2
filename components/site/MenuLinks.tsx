"use client";

import { ChevronDown } from "lucide-react";
import { navigation } from "@/components/landing/navigation";
import { siteCopy } from "@/lib/content/site";
import { siteRoutes } from "@/lib/site";
import { NavLink } from "./NavLink";

const subpages = siteRoutes.filter((r) => r.nav === "submenu" && r.published);

export function MenuLinks({ onNavigate }: { onNavigate?: () => void }) {
  return navigation.map(({ href, label }) => href === "/funzioni" && subpages.length ? (
    <div className="nav-feature" key={href}>
      <NavLink href={href} onClick={onNavigate}>{label}</NavLink>
      <details onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
      }} onKeyDown={(e) => {
        if (e.key !== "Escape" || !e.currentTarget.open) return;
        e.stopPropagation();
        e.currentTarget.open = false;
        e.currentTarget.querySelector("summary")?.focus();
      }}>
        <summary aria-label={siteCopy.featureMenu}><ChevronDown size={16} aria-hidden="true" /></summary>
        <div className="feature-menu-links">{subpages.map((r) => (
          <NavLink key={r.path} href={r.path} onClick={(e) => {
            const menu = e.currentTarget.closest("details");
            if (menu) menu.open = false;
            onNavigate?.();
          }}>{r.label}</NavLink>
        ))}</div>
      </details>
    </div>
  ) : <NavLink key={href} href={href} onClick={onNavigate}>{label}</NavLink>);
}
