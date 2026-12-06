import { LegalPage, legalMetadata } from "@/components/site/LegalPage";
import { cookie } from "@/lib/content/legale";

export const metadata = legalMetadata(cookie);

export default function Page() {
  return <LegalPage doc={cookie} />;
}
