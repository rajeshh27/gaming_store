import { Suspense } from "react";
import type { Metadata } from "next";
import { BookForm } from "@/components/BookForm";
import { T } from "@/components/ui";
import { m } from "@/lib/messages";

export const metadata: Metadata = {
  title: "Book a slot — KarthiPlayZone, Karaikal",
  description: "Book a PS5, PS4, PS3 or PS2 gaming station by the hour at KarthiPlayZone, Karaikal.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;

async function BookFromParams({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  return <BookForm initialGame={one(sp.game)} initialHours={Number(one(sp.hours)) || undefined} initialStation={one(sp.station)} />;
}

export default function BookPage({ searchParams }: { searchParams: SP }) {
  return (
    <main id="main" className="section page-top">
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
    </main>
  );
}
