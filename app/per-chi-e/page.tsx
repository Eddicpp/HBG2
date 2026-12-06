import { Audience } from "@/components/landing/audience";
import { ContentPage, ContentSection, RelatedLinks, TextSections } from "@/components/site/ContentPage";
import { audienceCopy, fits, page, profile, roles } from "@/lib/content/per-chi-e";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}>
    {fits.map(({ title, items }) => <ContentSection key={title} title={title}><ul className="content-list">{items.map((s) => <li key={s}>{s}</li>)}</ul></ContentSection>)}
    <Audience roles={roles} title={audienceCopy.fullHeading} />
    <TextSections sections={[profile]} />
    <RelatedLinks paths={["/ets", "/studi-e-associazioni"]} />
  </ContentPage>;
}
