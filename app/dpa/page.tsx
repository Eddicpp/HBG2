import { LegalPage, legalMetadata } from "@/components/site/LegalPage";
import { dpa } from "@/lib/content/legale";

export const metadata = legalMetadata(dpa);

export default function Page() {
  return <LegalPage doc={dpa} />;
}
