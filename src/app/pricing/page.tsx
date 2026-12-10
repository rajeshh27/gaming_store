import Link from "next/link";
import type { Metadata } from "next";
import { CalendarX, Cake, Trophy, Zap } from "lucide-react";
import { StreakCalc } from "@/components/Interactive";
import { Page, PageHeader, SectionHead } from "@/components/Page";
import { Cover, T } from "@/components/ui";
import { events, games, rates, site } from "@/lib/data";

export const metadata: Metadata = {
  title: `Pricing & offers — ₹100/hour gaming | ${site.name} ${site.city}`,
  description: "Simple hourly pricing: ₹100/hr on PS5, PS4, PS3 and PS2. Premium PS5 titles ₹200/hr with a streak discount. Tournament entry and party bookings.",
  alternates: { canonical: "/pricing" },
};

const premium = games.filter((g) => g.tag === "premium");

export default function PricingPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: "Pricing & offers", ta: "கட்டணம் & சலுகைகள்" }}
        title={{ en: <>Simple prices. <em>Serious</em> savings.</>, ta: <>எளிய விலை. <em>பெரிய</em> சேமிப்பு.</> }}
        lead={{ en: "Per station, per hour. No hidden charges — pay at the counter or online.", ta: "ஒரு ஸ்டேஷனுக்கு, ஒரு மணி நேரத்துக்கு. மறைமுகக் கட்டணம் இல்லை." }}
      />

      <section className="section page-body" aria-labelledby="rates-title">
        <div className="container">
          <SectionHead id="rates-title" title={{ en: "Hourly rates", ta: "மணி நேரக் கட்டணம்" }} />
          <div className="rate-grid">
            {rates.map((r) => (
              <div key={r.console} className="rate-card card glow-card reveal">
                <span className="console-badge big">{r.console}</span>
                <p className="rate-price"><b>₹{r.rate}</b><span><T en="/ hour" ta="/ மணி" /></span></p>
                <p className="rate-note"><T {...r.note} /></p>
                <Link href={`/games?console=${r.console.toLowerCase()}`} className="text-link"><T en={`Browse ${r.console} games`} ta={`${r.console} கேம்களைப் பாருங்கள்`} /> →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-body" aria-labelledby="premium-title">
        <div className="container">
          <SectionHead
            id="premium-title"
            eyebrow={{ en: "PS5 premium", ta: "PS5 பிரீமியம்" }}
            title={{ en: "Premium titles · ₹200/hr", ta: "பிரீமியம் கேம்கள் · ₹200/மணி" }}
            lead={{ en: "The newest blockbusters cost a little more — and get streak discounts.", ta: "புதிய பிளாக்பஸ்டர் கேம்கள் சற்று அதிகம் — தொடர் தள்ளுபடியுடன்." }}
          />
          <div className="premium-row">
            {premium.map((g) => (
              <Link key={g.id} href={`/games/${g.id}`} className="premium-card card reveal">
                <div className="premium-cover"><Cover game={g} sizes="120px" /></div>
                <div>
                  <h3 className="display" style={{ fontSize: 22 }}>{g.title}</h3>
                  <p style={{ color: "var(--text-secondary)", marginTop: 6 }}>{g.genre} · {g.console}</p>
                  <p className="rate-price small"><b>₹{g.pricePerHour}</b><span><T en="/ hour" ta="/ மணி" /></span></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="streak" className="section page-body" aria-labelledby="streak-title">
        <div className="container">
          <SectionHead id="streak-title" eyebrow={{ en: "Streak bonus", ta: "தொடர் போனஸ்" }} title={{ en: <>Play longer, <em>pay less.</em></>, ta: <>அதிகம் விளையாடுங்கள், <em>குறைவாக செலுத்துங்கள்.</em></> }} />
          <div className="streak-wrap"><StreakCalc /></div>
        </div>
      </section>

      <section className="section page-body" aria-labelledby="more-title">
        <div className="container">
          <SectionHead id="more-title" title={{ en: "Tournaments, parties & policy", ta: "போட்டிகள், பார்ட்டிகள் & விதிகள்" }} />
          <div className="tri-grid">
            <Link href="/tournaments" className="card info-card glow-card reveal">
              <Trophy size={26} color="var(--red)" aria-hidden />
              <h3 className="display"><T en={`Entry from ₹${Math.min(...events.map((e) => e.entry))}`} ta={`நுழைவு ₹${Math.min(...events.map((e) => e.entry))} முதல்`} /></h3>
              <p><T en="Per team, plus a small per-match fee. Trophy and Wall of Fame for the winner." ta="ஒரு அணிக்கு, கூடவே சிறிய போட்டிக் கட்டணம். வெற்றியாளருக்கு கோப்பை." /></p>
            </Link>
            <Link href="/parties" className="card info-card glow-card reveal" style={{ "--d": "80ms" } as React.CSSProperties}>
              <Cake size={26} color="var(--yellow)" aria-hidden />
              <h3 className="display"><T en="Party & group bookings" ta="பார்ட்டி & குழு புக்கிங்" /></h3>
              <p><T en="Book several stations together. Tell us the date and size and we'll quote you." ta="பல ஸ்டேஷன்களை ஒன்றாக புக் செய்யுங்கள். தேதியும் அளவும் சொன்னால் விலை சொல்வோம்." /></p>
            </Link>
            <Link href="/refunds" className="card info-card glow-card reveal" style={{ "--d": "160ms" } as React.CSSProperties}>
              <CalendarX size={26} color="var(--blue)" aria-hidden />
              <h3 className="display"><T en="Cancellation" ta="ரத்து" /></h3>
              <p><T en="Free up to 24 hours before · 50% from 6–24 hours · none under 6 hours." ta="24 மணி முன் வரை இலவசம் · 6–24 மணி 50% · 6 மணிக்குள் இல்லை." /></p>
            </Link>
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link href="/book" className="btn btn-cta btn-lg"><Zap size={18} aria-hidden /> <T en="Book a slot" ta="ஸ்லாட் புக் செய்" /></Link>
          </div>
        </div>
      </section>
    </Page>
  );
}
