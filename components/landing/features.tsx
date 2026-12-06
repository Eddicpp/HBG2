import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { examples, featureCopy as copy, homeFeatures, type Feature } from "@/lib/content/funzioni";
import { siteCopy } from "@/lib/content/site";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CashChart } from "./cash-chart";
import { ProductFrame } from "./product-frame";
import { Schedule } from "./schedule";
import { SectionHeading } from "./shared";

export function FeaturePreview({ feature }: { feature: Feature }) {
  if (feature.id === "cassa") return <CashChart />;
  if (feature.id === "scadenze") return <Schedule />;
  const { area, columns, rows } = examples[feature.id];

  return (
    <figure>
      <ProductFrame area={area}>
        <div className="mock-heading"><strong>{feature.title}</strong></div>
        <table className="mock-table">
          <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{rows.map((row) => <tr key={row.join("|")}><th scope="row">{row[0]}</th>{row.slice(1).map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </ProductFrame>
      <figcaption className="mock-caption">{copy.illustration}</figcaption>
    </figure>
  );
}

function FeatureLink({ feature }: { feature: Feature }) {
  return feature.href && <Link className="button button-secondary" href={feature.href}>{siteCopy.more}: {feature.title}</Link>;
}

export function Features({ features = homeFeatures, title = copy.heading, children }: { features?: readonly Feature[]; title?: string; children?: ReactNode }) {
  return (
    <section className="section" id="funzioni" aria-labelledby="funzioni-title">
      <div className="shell">
        <SectionHeading label={copy.label} id="funzioni-title" title={title} description={copy.description} />
        <div className="features-desktop">
          <Tabs className="features-grid" defaultValue={features[0]?.id} orientation="vertical">
            <TabsList className="feature-list" aria-label={copy.previews}>
              {features.map(({ id, title, text }) => <TabsTrigger className="feature-trigger" key={id} value={id}><span><strong>{title}</strong><span className="feature-description">{text}</span></span><ArrowRight size={16} aria-hidden="true" /></TabsTrigger>)}
            </TabsList>
            <div className="feature-stage">{features.map((feature) => <TabsContent className="feature-preview" key={feature.id} value={feature.id}><FeaturePreview feature={feature} /><FeatureLink feature={feature} /></TabsContent>)}</div>
          </Tabs>
        </div>
        <div className="features-mobile">{features.map((feature) => (
          <article key={feature.id}>
            <h3 id={`funzione-${feature.id}`}>{feature.title}</h3>
            <p>{feature.text}</p>
            <details className="feature-disclosure">
              <summary aria-labelledby={`anteprima-${feature.id} funzione-${feature.id}`}>
                <span id={`anteprima-${feature.id}`}>{copy.preview}</span><ChevronDown size={16} aria-hidden="true" />
              </summary>
              <FeaturePreview feature={feature} />
            </details>
            <FeatureLink feature={feature} />
          </article>
        ))}</div>
        {children}
      </div>
    </section>
  );
}
