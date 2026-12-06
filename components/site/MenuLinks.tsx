"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { headerMenu, type MenuGroup } from "@/components/landing/navigation";
import { NavLink } from "./NavLink";

const inGroup = (group: MenuGroup, pathname: string) => group.items.some(({ href }) => pathname === href || pathname.startsWith(`${href}/`));

/** Menu a tendina del desktop: un <details> per gruppo, si chiude con Esc, clic fuori o cambio pagina. */
function DesktopGroup({ group }: { group: MenuGroup }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    function close(event: PointerEvent) {
      if (ref.current?.open && !ref.current.contains(event.target as Node)) ref.current.open = false;
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <details ref={ref} className="nav-group" data-current={inGroup(group, pathname) || undefined}
      onToggle={(e) => {
        if (!e.currentTarget.open) return;
        document.querySelectorAll<HTMLDetailsElement>(".nav-group[open]").forEach((other) => { if (other !== e.currentTarget) other.open = false; });
      }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !e.currentTarget.open) return;
        e.stopPropagation();
        e.currentTarget.open = false;
        e.currentTarget.querySelector("summary")?.focus();
      }}>
      <summary>{group.label}<ChevronDown size={16} aria-hidden="true" /></summary>
      <ul className="nav-panel">
        {group.items.map(({ href, label, child }) => <li key={href} className={child ? "nav-child" : undefined}><NavLink href={href}>{label}</NavLink></li>)}
      </ul>
    </details>
  );
}

export function MenuLinks({ variant, onNavigate }: { variant: "desktop" | "mobile"; onNavigate?: () => void }) {
  if (variant === "mobile") {
    return headerMenu.map((entry) => entry.kind === "group" ? (
      <div className="mobile-group" key={entry.id}>
        <p className="mobile-group-title">{entry.label}</p>
        <ul>{entry.items.map(({ href, label, child }) => <li key={href} className={child ? "nav-child" : undefined}><NavLink href={href} onClick={onNavigate}>{label}</NavLink></li>)}</ul>
      </div>
    ) : <NavLink key={entry.href} className="mobile-top-link" href={entry.href} onClick={onNavigate}>{entry.label}</NavLink>);
  }
  return headerMenu.map((entry) => entry.kind === "group"
    ? <DesktopGroup key={entry.id} group={entry} />
    : <NavLink key={entry.href} className="nav-top-link" href={entry.href}>{entry.label}</NavLink>);
}
