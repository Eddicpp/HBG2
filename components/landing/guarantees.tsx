import Link from "next/link";
import { ContentSection } from "@/components/site/ContentPage";
import { guarantees } from "@/lib/content/garanzie";

export function Guarantees() {
  return <ContentSection id="garanzie" title={guarantees.title} tint>
    <div className="fit-columns">
      {guarantees.items.map(({ title, text, link }) => <div key={title}>
        <h3>{title}</h3><p className="body-copy">{text}</p>
        {link && <Link className="underline underline-offset-4" href={link.href}>{link.label}</Link>}
      </div>)}
    </div>
  </ContentSection>;
}
