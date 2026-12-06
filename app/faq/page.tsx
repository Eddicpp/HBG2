import { Faq } from "@/components/landing/faq";
import { ContentPage } from "@/components/site/ContentPage";
import { faqCopy, groups, page } from "@/lib/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <ContentPage page={page}><Faq groups={groups} title={faqCopy.topics} /></ContentPage>;
}
