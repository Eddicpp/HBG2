import { LegalPage, legalMetadata } from "@/components/site/LegalPage";
import { nda } from "@/lib/content/legale";

export const metadata = legalMetadata(nda);

export default function Page() {
  return <LegalPage doc={nda} />;
}
