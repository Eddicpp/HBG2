import { AcademyLessons, AcademyPath } from "@/components/site/AcademyPath";
import { ContentPage, TextSections } from "@/components/site/ContentPage";
import { page, related, sections } from "@/lib/content/academy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page} related={related}>
    <TextSections sections={sections} />
    <AcademyPath />
    <AcademyLessons />
  </ContentPage>;
}
