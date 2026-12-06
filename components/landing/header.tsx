import { LOGIN_URL, withLandingUtm } from "@/lib/config";
import { siteCopy as copy } from "@/lib/content/site";
import { MenuLinks } from "@/components/site/MenuLinks";
import { MobileMenu } from "./mobile-menu";
import { Brand, TrialLink } from "./shared";
import { TrackedLink } from "./TrackedLink";

export function Header() {
  return (
    <header className="site-header" id="header">
      <a className="skip-link" href="#contenuto">{copy.skip}</a>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label={copy.navigation}>
          <MenuLinks variant="desktop" />
        </nav>
        <div className="header-actions"><TrackedLink href={withLandingUtm(LOGIN_URL, "header")} label={copy.login} section="header">{copy.login}</TrackedLink><TrialLink section="header" /></div>
        <MobileMenu trial={<TrialLink section="header" />} />
      </div>
    </header>
  );
}
