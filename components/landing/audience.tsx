import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { audienceCopy as copy, roles as defaultRoles } from "@/lib/content/per-chi-e";
import type { ReactNode } from "react";
import { MoreLink } from "@/components/site/ContentPage";
import { DemoLink, SectionHeading, TrialLink } from "./shared";

type Role = { id: string; label: string; title: string; objection: string; response: string; cta: "trial" | "demo" };

export function Audience({ roles = defaultRoles, title = copy.heading, children }: { roles?: readonly Role[]; title?: string; children?: ReactNode }) {
  return (
    <section className="section section-tint" id="ruoli" aria-labelledby="per-chi">
      <div className="shell split-section audience-layout">
        <SectionHeading label={copy.label} id="per-chi" title={title} description={copy.description} />
        <Tabs defaultValue={roles[0]?.id}>
          <TabsList aria-label={copy.picker}>
            {roles.map(({ id, label }) => <TabsTrigger key={id} value={id}>{label}</TabsTrigger>)}
          </TabsList>
          {roles.map(({ id, title, objection, response, cta }) => <TabsContent key={id} value={id}><h3>{title}</h3><p className="objection">{objection}</p><p>{response}</p>{cta === "trial" ? <TrialLink section="ruoli" /> : <DemoLink section="ruoli" />}{id === "commercialista" && <MoreLink path="/studi-e-associazioni" label={copy.studioLink} />}</TabsContent>)}
        </Tabs>
      </div>
      {children && <div className="shell">{children}</div>}
    </section>
  );
}
