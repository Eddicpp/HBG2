import { Audience } from "@/components/landing/audience";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { audienceCopy, fits, page, profile, roles } from "@/lib/content/per-chi-e";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={["/da-excel", "/studi-e-associazioni", "/ets"]}>
    <section className="section">
      <div className="shell fit-columns">{fits.map(({ title, items }) => (
        <div key={title}><h2>{title}</h2><ul className="content-list">{items.map((s) => <li key={s}>{s}</li>)}</ul></div>
      ))}</div>
    </section>
    <Audience roles={roles} title={audienceCopy.fullHeading} />
    <TextSections sections={[profile]} />
  </ContentPage>;
}
