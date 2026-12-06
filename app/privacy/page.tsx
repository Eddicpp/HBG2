import { LegalPage, legalMetadata } from "@/components/site/LegalPage";
import { privacy } from "@/lib/content/legale";

export const metadata = legalMetadata(privacy);

export default function Page() {
  return <LegalPage doc={privacy} />;
}
