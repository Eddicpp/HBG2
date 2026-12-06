"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DEMO_URL, TRIAL_URL, withLandingUtm } from "@/lib/config";
import { siteCopy as copy } from "@/lib/content/site";
import { TrackedLink } from "./TrackedLink";

export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setVisible(false);
    if (pathname !== "/") return;
    const hero = document.getElementById("inizio");
    const demo = document.getElementById("demo");
    if (!hero || !demo || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(() => {
      const demoBounds = demo.getBoundingClientRect();
      const demoVisible = demoBounds.top < window.innerHeight && demoBounds.bottom > 0;
      setVisible(hero.getBoundingClientRect().bottom <= 0 && !demoVisible);
    });
    observer.observe(hero);
    observer.observe(demo);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav id="cta-mobile" className="mobile-cta-bar" aria-label={copy.quickActions} hidden={pathname !== "/" || !visible}>
      <TrackedLink className="button button-primary" href={withLandingUtm(TRIAL_URL, "cta-mobile")} label={copy.shortTrial} section="cta-mobile">{copy.shortTrial}</TrackedLink>
      <TrackedLink className="button button-secondary" href={withLandingUtm(DEMO_URL, "cta-mobile")} label={copy.shortDemo} section="cta-mobile">{copy.shortDemo}</TrackedLink>
    </nav>
  );
}
