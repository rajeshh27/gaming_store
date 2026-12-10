import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowLeft, Clock, Gamepad2, Tag, Users, Zap } from "lucide-react";
import { GameGrid } from "@/components/GameGrid";
import { Page } from "@/components/Page";
import { Cover, KeyArt, T } from "@/components/ui";
import { gameById, games, site, stations, streakOffer } from "@/lib/data";
import { m } from "@/lib/messages";

export function generateStaticParams() {
  return games.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/games/[id]">): Promise<Metadata> {
  const g = gameById((await params).id);
  if (!g) return {};
  return {
    title: `${g.title} — play on ${g.console} in ${site.city} | ${site.name}`,
    description: `Play ${g.title} (${g.genre}, ${g.players} player${g.players === "1" ? "" : "s"}) on ${g.console} at ${site.name}, ${site.city}. ₹${g.pricePerHour}/hour. Book a slot online.`,
    alternates: { canonical: `/games/${g.id}` },
    openGraph: { images: g.cover ? [g.cover] : undefined },
  };
}

const tagMsg = { premium: m.stage.premium, new: m.stage.newArrival, popular: m.stage.popular } as const;

export default async function GamePage({ params }: PageProps<"/games/[id]">) {
  const g = gameById((await params).id);
  if (!g) notFound();

  // PS5 games run on every PS5 station; the themed station is listed first.
  const themed = stations.filter((s) => s.gameId === g.id);
  const runsOn = g.console === "PS5" ? [...themed, ...stations.filter((s) => s.gameId !== g.id)] : [];
  const similar = games.filter((x) => x.id !== g.id && (x.genre === g.genre || x.console === g.console)).slice(0, 6);
  const streak = g.id === streakOffer.gameId;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: g.title,
    genre: g.genre,
    gamePlatform: `PlayStation ${g.console.slice(2)}`,
    image: g.cover,
    offers: { "@type": "Offer", price: g.pricePerHour, priceCurrency: "INR", description: `Per hour of play at ${site.name}, ${site.city}`, seller: { "@type": "LocalBusiness", name: site.name } },
  };

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="game-hero" style={{ "--c1": g.c1, "--c2": g.c2 } as CSSProperties} aria-labelledby="game-title">
        <div className="game-hero-art" aria-hidden><KeyArt game={g} poster={false} /></div>
        <div className="container">
          <Link href="/games" className="back-link"><ArrowLeft size={16} aria-hidden /> <T en="All games" ta="எல்லா கேம்களும்" /></Link>
        </div>
        <div className="container game-hero-inner">
          <div className="game-hero-copy">
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span className="chip">{g.console}</span>
              <span className="chip">{g.genre}</span>
              {g.tag && <span className={`chip ${g.tag === "premium" ? "chip-yellow" : g.tag === "new" ? "chip-green" : "chip-red"}`}><T {...tagMsg[g.tag]} /></span>}
            </div>
            <h1 id="game-title" className="display game-title">{g.title}</h1>
            <dl className="game-facts">
              <div><dt><Tag size={16} aria-hidden /> <T en="Price" ta="விலை" /></dt><dd><T {...m.stage.perHour(g.pricePerHour)} /></dd></div>
              <div><dt><Users size={16} aria-hidden /> <T en="Players" ta="வீரர்கள்" /></dt><dd><T {...m.stage.players(g.players)} /></dd></div>
              <div><dt><Gamepad2 size={16} aria-hidden /> <T en="Console" ta="கன்சோல்" /></dt><dd>{g.console}</dd></div>
              <div><dt><Clock size={16} aria-hidden /> <T en="Slots" ta="ஸ்லாட்" /></dt><dd><T {...m.stage.slots} /></dd></div>
            </dl>
            {streak && (
              <p className="streak-note">
                <Zap size={16} aria-hidden /> <T en={`Streak offer: ₹${streakOffer.offPerHour} off every consecutive hour.`} ta={`தொடர் சலுகை: தொடர்ச்சியான ஒவ்வொரு மணிக்கும் ₹${streakOffer.offPerHour} தள்ளுபடி.`} />{" "}
                <Link href="/pricing#streak"><T en="See the calculator" ta="கணக்கிடுங்கள்" /></Link>
              </p>
            )}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <Link href={`/book?game=${g.id}`} className="btn btn-cta btn-lg"><Zap size={18} aria-hidden /> <T en="Book this game" ta="இந்த கேமை புக் செய்" /></Link>
              <Link href="/pricing" className="btn btn-ghost btn-lg"><T en="Pricing" ta="கட்டணம்" /></Link>
            </div>
          </div>
          <div className="game-hero-cover">
            <Cover game={g} fs={22} sizes="(max-width: 760px) 60vw, 340px" priority />
          </div>
        </div>
      </section>

      {runsOn.length > 0 && (
        <section className="section page-body" aria-labelledby="where-title">
          <div className="container">
            <h2 id="where-title" className="display sub-title"><T en="Where to play it" ta="எங்கே விளையாடலாம்" /></h2>
            <ul className="station-chips">
              {runsOn.map((s) => (
                <li key={s.code}>
                  <Link href={`/book?game=${g.id}&station=${s.code}`} className={s.gameId === g.id ? "themed" : undefined}>
                    <span className="console-badge">PS5 · {s.code}</span> {s.name}
                    {s.gameId === g.id && <span className="chip chip-xs chip-red"><T en="Themed" ta="தீம்" /></span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section page-body" aria-labelledby="similar-title">
        <div className="container">
          <h2 id="similar-title" className="display sub-title"><T en="You might also like" ta="இவையும் பிடிக்கலாம்" /></h2>
          <GameGrid list={similar} />
        </div>
      </section>
    </Page>
  );
}
