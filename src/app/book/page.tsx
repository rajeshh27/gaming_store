import { Suspense } from "react";
import type { Metadata } from "next";
import { site } from "@/lib/data";
import { BookForm } from "@/components/BookForm";
import { Page } from "@/components/Page";
import { T } from "@/components/ui";
import { m } from "@/lib/messages";

export const metadata: Metadata = {
  title: `Book a slot — ${site.name}, ${site.city}`,
  description: `Book a PS5, PS4, PS3 or PS2 gaming station by the hour at ${site.name}, ${site.city}.`,
};

type SP = Promise<Record<string, string | string[] | undefined>>;

async function BookFromParams({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const game = one(sp.game), hours = one(sp.hours), station = one(sp.station);
  // Next keeps visited pages mounted, so the form would keep its old state; the key resets it whenever the link changes.
  return <BookForm key={`${game}|${hours}|${station}`} initialGame={game} initialHours={Number(hours) || undefined} initialStation={station} />;
}

export default function BookPage({ searchParams }: { searchParams: SP }) {
  return (
    <Page className="section page-top">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow"><T {...m.book.eyebrow} /></p>
            <h1 className="display section-title" style={{ marginTop: 14 }}><T {...m.book.title} /></h1>
          </div>
          <p className="lead"><T {...m.book.lead} /></p>
        </div>
        <Suspense fallback={<div className="card skeleton" style={{ height: 520 }} />}>
          <BookFromParams searchParams={searchParams} />
        </Suspense>
      </div>
    </Page>
  );
}
