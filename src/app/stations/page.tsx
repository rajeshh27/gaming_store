import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/data";
import { Armchair, Gamepad2, Monitor, Zap } from "lucide-react";
import { StationGrid } from "@/components/Interactive";
import { Page, PageHeader, SectionHead } from "@/components/Page";
import { T } from "@/components/ui";

export const metadata: Metadata = {
  title: `PS5 stations — 10 themed gaming zones | ${site.name} ${site.city}`,
  description: `Ten themed PS5 stations at ${site.name}, ${site.city} — Vice City, FIFA Arena, SmackDown Zone and more. Book your station by the hour.`,
  alternates: { canonical: "/stations" },
};

const perks = [
  { icon: Monitor, t: { en: "Big-screen setup", ta: "பெரிய திரை" }, b: { en: "Every station has its own screen and sound.", ta: "ஒவ்வொரு ஸ்டேஷனுக்கும் தனித் திரை, ஒலி." } },
  { icon: Gamepad2, t: { en: "Controllers ready", ta: "கன்ட்ரோலர்கள் தயார்" }, b: { en: "Charged pads for up to 4 players on multiplayer games.", ta: "மல்டிபிளேயர் கேம்களில் 4 பேர் வரை." } },
  { icon: Armchair, t: { en: "Comfy seats & snacks", ta: "வசதியான இருக்கை & ஸ்நாக்ஸ்" }, b: { en: "Settle in for a long session.", ta: "நீண்ட நேரம் வசதியாக விளையாடுங்கள்." } },
];

export default function StationsPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: "Our stations", ta: "எங்கள் ஸ்டேஷன்கள்" }}
        title={{ en: <>Pick your <em>zone.</em></>, ta: <>உங்கள் <em>ஜோனைத்</em> தேர்ந்தெடுங்கள்.</> }}
        lead={{ en: "Ten themed PS5 stations, each with its own name and vibe. Every PS5 game runs on every station.", ta: "பத்து தீம் PS5 ஸ்டேஷன்கள். எல்லா PS5 கேம்களும் எல்லா ஸ்டேஷன்களிலும் இயங்கும்." }}
      />
      <section className="section page-body" aria-label="Stations">
        <div className="container">
          <StationGrid />
        </div>
      </section>
      <section className="section page-body" aria-labelledby="perks-title">
        <div className="container">
          <SectionHead id="perks-title" title={{ en: "What every station has", ta: "ஒவ்வொரு ஸ்டேஷனிலும்" }} />
          <div className="tri-grid">
            {perks.map(({ icon: Icon, t, b }, i) => (
              <div key={i} className="card info-card reveal" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <Icon size={26} color="var(--red)" aria-hidden />
                <h3 className="display"><T {...t} /></h3>
                <p><T {...b} /></p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link href="/book" className="btn btn-cta btn-lg"><Zap size={18} aria-hidden /> <T en="Book a station" ta="ஸ்டேஷன் புக் செய்" /></Link>
          </div>
        </div>
      </section>
    </Page>
  );
}
