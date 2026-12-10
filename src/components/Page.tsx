import type { ReactNode } from "react";
import { Effects } from "./client";
import { T } from "./ui";
import type { Msg } from "@/lib/messages";

/**
 * Every page renders inside this. It gives:
 * - one <main id="main"> (target of the skip link)
 * - scroll-reveal / animation pausing, started only after this page has hydrated
 * Deliberately no <ViewTransition>: snapshotting the outgoing page cost 300–600 ms per click in testing,
 * so pages swap instantly instead (all routes are static and prefetched).
 */
export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <>
      <main id="main" className={className}>
        {children}
      </main>
      <Effects />
    </>
  );
}

/** Inner-page header (plan §1.9): eyebrow + big title on carbon with the white top spotlight and a red neon underline. */
export function PageHeader({ eyebrow, title, lead, children }: { eyebrow: Msg; title: Msg; lead?: Msg; children?: ReactNode }) {
  return (
    <header className="page-header spotlight">
      <div className="container">
        <p className="eyebrow"><T {...eyebrow} /></p>
        <h1 className="display page-title"><T {...title} /></h1>
        <span className="neon-underline" aria-hidden />
        {lead && <p className="lead" style={{ marginTop: 22 }}><T {...lead} /></p>}
        {children}
      </div>
    </header>
  );
}

/** Section heading used inside inner pages. */
export function SectionHead({ id, eyebrow, title, lead }: { id: string; eyebrow?: Msg; title: Msg; lead?: Msg }) {
  return (
    <div className="section-head reveal">
      <div>
        {eyebrow && <p className="eyebrow"><T {...eyebrow} /></p>}
        <h2 id={id} className="display section-title" style={{ marginTop: eyebrow ? 14 : 0 }}><T {...title} /></h2>
      </div>
      {lead && <p className="lead"><T {...lead} /></p>}
    </div>
  );
}
