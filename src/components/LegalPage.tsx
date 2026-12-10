import { AlertTriangle } from "lucide-react";
import { m, type Msg } from "@/lib/messages";
import { Page } from "./Page";
import { T } from "./ui";

export type LegalSection = { h: Msg; items: Msg[] };

/** Shared layout for Terms / Privacy / Refunds. Content is a DRAFT until the owner approves it (plan §0, Q5). */
export function LegalPage({ title, sections }: { title: Msg; sections: LegalSection[] }) {
  return (
    <Page className="section page-top">
      <div className="container legal">
        <h1 className="display section-title"><T {...title} /></h1>
        <p className="draft-banner" role="note"><AlertTriangle size={18} aria-hidden /> <T {...m.legal.draft} /></p>
        {sections.map((s, i) => (
          <section key={i}>
            <h2><T {...s.h} /></h2>
            <ul>
              {s.items.map((it, j) => <li key={j}><T {...it} /></li>)}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
