import { LegalPage, legalMetadata } from "@/components/site/LegalPage";
import { termini } from "@/lib/content/legale";

export const metadata = legalMetadata(termini);

export default function Page() {
  return <LegalPage doc={termini} />;
}
