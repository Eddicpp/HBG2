"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LOGIN_URL, withLandingUtm } from "@/lib/config";
import { siteCopy as copy } from "@/lib/content/site";
import { MenuLinks } from "@/components/site/MenuLinks";
import { TrackedLink } from "./TrackedLink";

export function MobileMenu({ trial }: { trial: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="mobile-menu" onKeyDown={(event) => {
      if (event.key === "Escape" && open) closeMenu();
    }}>
      <button ref={trigger} className="menu-toggle" type="button" aria-expanded={open} aria-controls={id} aria-label={open ? copy.closeMenu : copy.openMenu} onClick={() => setOpen(!open)}>
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      <nav className="mobile-links" aria-label={copy.mobileNavigation} id={id} hidden={!open}>
        <MenuLinks variant="mobile" onNavigate={closeMenu} />
        <TrackedLink href={withLandingUtm(LOGIN_URL, "header")} label={copy.login} section="header" onClick={closeMenu}>{copy.login}</TrackedLink>
        <div onClick={closeMenu}>{trial}</div>
      </nav>
    </div>
  );
}
