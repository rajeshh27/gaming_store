import Link from "next/link";
import type { Metadata } from "next";
import { MessageCircle, Swords, Trophy, Users } from "lucide-react";
import { Page, PageHeader, SectionHead } from "@/components/Page";
import { RankCard, TourCard } from "@/components/Sections";
import { Cover, T } from "@/components/ui";
import { events, gameById, site } from "@/lib/data";

export const metadata: Metadata = {
  title: `Tournaments — FC 26 & WWE leagues | ${site.name} ${site.city}`,
  description: `Enter FC 26 1v1 leagues and WWE SmackDown tag-team battles at ${site.name}, ${site.city}. Home-and-away league, semi-finals, grand final, trophy and Wall of Fame.`,
  alternates: { canonical: "/tournaments" },
};

const steps = [
  { t: { en: "Register", ta: "பதிவு" }, b: { en: "Pay the entry fee at the counter or on WhatsApp to lock your place.", ta: "நுழைவுக் கட்டணம் செலுத்தி இடத்தை உறுதிசெய்யுங்கள்." } },
  { t: { en: "League", ta: "லீக்" }, b: { en: "Play everyone home and away. The table decides who goes through.", ta: "எல்லோருடனும் ஹோம் & அவே. அட்டவணையே முன்னேறுபவர்களைத் தீர்மானிக்கும்." } },
  { t: { en: "Semi-finals", ta: "அரையிறுதி" }, b: { en: "The top 4 on the table go through.", ta: "அட்டவணையின் முதல் 4 பேர் முன்னேறுவர்." } },
  { t: { en: "Grand final", ta: "இறுதிப் போட்டி" }, b: { en: "Winner lifts the trophy and joins the Wall of Fame.", ta: "வெற்றியாளருக்கு கோப்பையும் புகழ் சுவரில் இடமும்." } },
];

const rules = [
  { en: "Each event's full rules and schedule are published when registration opens.", ta: "ஒவ்வொரு போட்டியின் முழு விதிகளும் அட்டவணையும் பதிவு தொடங்கும்போது வெளியிடப்படும்." },
  { en: "Be at the lounge before your match time — late arrivals may forfeit.", ta: "போட்டி நேரத்துக்கு முன் வாருங்கள் — தாமதமானால் தோல்வியாகக் கருதப்படலாம்." },
  { en: "Match settings are fixed by staff and the same for everyone.", ta: "போட்டி அமைப்புகள் ஊழியர்களால் நிர்ணயிக்கப்படும்." },
  { en: "A small per-match fee covers station time.", ta: "ஒவ்வொரு போட்டிக்கும் சிறிய கட்டணம் உண்டு." },
  { en: "Staff decisions on disputes are final.", ta: "சர்ச்சைகளில் ஊழியர்களின் முடிவே இறுதி." },
];

export default function TournamentsPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: "Tournaments", ta: "போட்டிகள்" }}
        title={{ en: <>Enter the <em>arena.</em></>, ta: <><em>களத்தில்</em> இறங்குங்கள்.</> }}
        lead={{ en: "FC 26 1v1 leagues and WWE SmackDown tag-team battles. Dates are announced on WhatsApp and Instagram first.", ta: "FC 26 1v1 லீக் மற்றும் WWE SmackDown டேக்-டீம் மோதல்கள். தேதிகள் முதலில் வாட்ஸ்அப், இன்ஸ்டாகிராமில் அறிவிக்கப்படும்." }}
      />

      <section className="section page-body" aria-labelledby="events-title">
        <div className="container">
          <SectionHead id="events-title" title={{ en: "Upcoming events", ta: "வரவிருக்கும் போட்டிகள்" }} />
          <div className="event-grid">
            {events.map((e) => {
              const g = gameById(e.game)!;
              return (
                <article key={e.id} className="event-card card glow-card reveal">
                  <div className="event-cover"><Cover game={g} sizes="140px" /></div>
                  <div className="event-body">
                    <span className="chip chip-red chip-xs"><T en="Next season opens soon" ta="அடுத்த சீசன் விரைவில்" /></span>
                    <h3 className="display">{e.title}</h3>
                    <p className="event-format"><T {...e.format} /></p>
                    <ul className="event-meta">
                      <li><Trophy size={15} aria-hidden /> <T en={`₹${e.entry} entry`} ta={`₹${e.entry} நுழைவு`} /></li>
                      <li><Users size={15} aria-hidden /> <T en={`${e.slots} slots`} ta={`${e.slots} இடங்கள்`} /></li>
                      <li><Swords size={15} aria-hidden /> {g.title}</li>
                    </ul>
                    <a href={`${site.whatsapp}?text=${encodeURIComponent(`Please notify me when ${e.title} registration opens.`)}`} className="btn btn-cta btn-sm"><MessageCircle size={16} aria-hidden /> <T en="Notify me" ta="தெரிவியுங்கள்" /></a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section page-body" aria-labelledby="format-title">
        <div className="container">
          <SectionHead id="format-title" eyebrow={{ en: "How it works", ta: "எப்படி நடக்கும்" }} title={{ en: "From sign-up to trophy", ta: "பதிவிலிருந்து கோப்பை வரை" }} />
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i} className="card reveal" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <span className="step-n" aria-hidden>0{i + 1}</span>
                <h3 className="display"><T {...s.t} /></h3>
                <p><T {...s.b} /></p>
              </li>
            ))}
          </ol>
          <div className="tour-grid" style={{ marginTop: 32 }}>
            <TourCard />
            <RankCard />
          </div>
        </div>
      </section>

      <section className="section page-body" aria-labelledby="rules-title">
        <div className="container legal">
          <h2 id="rules-title" className="display sub-title"><T en="Ground rules" ta="அடிப்படை விதிகள்" /></h2>
          <ul>{rules.map((r, i) => <li key={i}><T {...r} /></li>)}</ul>
          <p style={{ marginTop: 24 }}><Link href="/ranks" className="text-link"><T en="See the full team rankings" ta="முழு அணி தரவரிசையைப் பாருங்கள்" /> →</Link></p>
        </div>
      </section>
    </Page>
  );
}
