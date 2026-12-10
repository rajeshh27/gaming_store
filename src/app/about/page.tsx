import Link from "next/link";
import type { Metadata } from "next";
import { Page, PageHeader, SectionHead } from "@/components/Page";
import { Gallery, Stats, Visit } from "@/components/Sections";
import { T } from "@/components/ui";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: `About — ${site.city}'s gaming lounge since 2003 | ${site.name}`,
  description: `${site.name} has been ${site.city}'s home of console gaming since 6 July 2003 — from PS2 to PS5, tournaments, parties and console sales & service.`,
  alternates: { canonical: "/about" },
};

// Console eras: the order is factual; no extra dates are claimed beyond the founding date.
const eras = [
  { k: "PS2", t: { en: "Where it started", ta: "தொடக்கம்" }, b: { en: `Opened on ${site.founded} with PlayStation 2.`, ta: `${site.founded} அன்று PlayStation 2 உடன் தொடங்கியது.` } },
  { k: "PS3", t: { en: "The co-op years", ta: "கூட்டு விளையாட்டு ஆண்டுகள்" }, b: { en: "A library that grew to 248 PS3 games, still played today.", ta: "248 PS3 கேம்கள் — இன்றும் விளையாடப்படுகின்றன." } },
  { k: "PS4", t: { en: "Leagues and squads", ta: "லீக் & குழுக்கள்" }, b: { en: "194 PS4 titles — the backbone of the library.", ta: "194 PS4 கேம்கள் — தொகுப்பின் முதுகெலும்பு." } },
  { k: "PS5", t: { en: "Feel the game", ta: "கேமை உணருங்கள்" }, b: { en: "Ten themed PS5 stations and day-one releases like GTA VI.", ta: "பத்து தீம் PS5 ஸ்டேஷன்கள், GTA VI போன்ற புதிய வெளியீடுகள்." } },
];

export default function AboutPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: `About ${site.short}`, ta: `${site.short} பற்றி` }}
        title={{ en: <>Karaikal&apos;s home of <em>play.</em></>, ta: <>காரைக்காலின் <em>விளையாட்டு</em> இல்லம்.</> }}
        lead={{ en: "A neighbourhood console lounge that has grown up with its players — four PlayStation generations under one roof.", ta: "வீரர்களுடன் சேர்ந்து வளர்ந்த ஒரு கன்சோல் லவுஞ்ச் — நான்கு PlayStation தலைமுறைகள் ஒரே இடத்தில்." }}
      />

      <section className="section page-body" aria-labelledby="story-title">
        <div className="container">
          <SectionHead id="story-title" eyebrow={{ en: "Our story", ta: "எங்கள் கதை" }} title={{ en: "Four generations of play", ta: "நான்கு தலைமுறை விளையாட்டு" }} />
          <ol className="timeline">
            {eras.map((e, i) => (
              <li key={e.k} className="reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <span className="tl-badge">{e.k}</span>
                <h3 className="display"><T {...e.t} /></h3>
                <p><T {...e.b} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Stats />

      <section className="section page-body" aria-labelledby="store-title">
        <div className="container">
          <div className="card store-band reveal">
            <div>
              <p className="eyebrow"><T en={site.store} ta={site.store} /></p>
              <h2 id="store-title" className="display sub-title" style={{ marginTop: 12 }}><T en="Consoles sold and serviced, next door." ta="கன்சோல் விற்பனையும் சர்வீஸும், அருகிலேயே." /></h2>
              <p className="lead" style={{ marginTop: 12 }}><T en="Consoles, controllers and accessories, plus service for every game console." ta="கன்சோல்கள், கன்ட்ரோலர்கள், உதிரிபாகங்கள், அனைத்து கேம் கன்சோல்களுக்கும் சர்வீஸ்." /></p>
            </div>
            <Link href="/services" className="btn btn-frost btn-lg"><T en="Sales & service" ta="விற்பனை & சர்வீஸ்" /> →</Link>
          </div>
        </div>
      </section>

      <Gallery />
      <Visit />
    </Page>
  );
}
