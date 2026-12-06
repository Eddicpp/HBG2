import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hubFeatures } from "@/lib/content/funzioni";

/** Elenco delle funzioni su /funzioni: ogni scheda porta alla sua pagina. */
export function FeatureCards() {
  return (
    <ul className="feature-cards">
      {hubFeatures.map(({ id, title, text, href }) => (
        <li key={id}>
          <h3><Link href={href}>{title}<ArrowRight size={18} aria-hidden="true" /></Link></h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
