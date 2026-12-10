import Link from "next/link";
import type { CSSProperties } from "react";
import { Cake, Clock, Gamepad2, Mail, MapPin, Medal, MessageCircle, Phone, Ticket, Trophy, Zap } from "lucide-react";
import Image from "next/image";
import { games, lounge, site, storefront, teams, totalGames } from "@/lib/data";
import { m } from "@/lib/messages";
import { CountUp, OpenStatus } from "./client";
import { StreakCalc } from "./Interactive";
import { Controller, Cover, Logo, T } from "./ui";

/* ───────── announcement ticker ───────── */
export function Ticker() {
  const items = [...m.ticker, ...m.ticker];
  return (
    <aside className="ticker" aria-label="Announcements">
      <div className="ticker-track">
        {items.map((n, i) => (
          <span key={i} className="ticker-item" aria-hidden={i >= m.ticker.length}>
            <span className="live-dot" aria-hidden />
            <b><T {...n.b} /></b> <T {...n.t} />
          </span>
        ))}
      </div>
    </aside>
  );
}

/* ───────── offers ───────── */
const offerIcons = [
  { icon: Gamepad2, color: "var(--blue)" },
  { icon: Zap, color: "var(--yellow)" },
  { icon: Trophy, color: "var(--red)" },
];
export function Offers() {
  return (
    <section id="offers" className="section" aria-labelledby="offers-title">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow"><T {...m.offers.eyebrow} /></p>
            <h2 id="offers-title" className="display section-title" style={{ marginTop: 14 }}><T {...m.offers.title} /></h2>
          </div>
          <p className="lead"><T {...m.offers.lead} /></p>
        </div>
        <div className="offers-grid">
          <StreakCalc />
          <div style={{ display: "grid", gap: 14 }}>
            {m.offers.cards.map((o, i) => {
              const { icon: Icon, color } = offerIcons[i];
              return (
                <div key={i} className="offer-card card glow-card reveal" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
                  <span className="offer-icon" aria-hidden style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, color }}>
                    <Icon size={24} />
                  </span>
                  <div>
                    <span className="chip chip-xs"><T {...o.chip} /></span>
                    <h3 className="display" style={{ fontSize: 22, marginBlock: "10px 6px", letterSpacing: "-0.02em" }}><T {...o.title} /></h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.55 }}><T {...o.body} /></p>
                  </div>
                </div>
              );
            })}
            <p className="see-all" style={{ textAlign: "left", marginTop: 4 }}><Link href="/pricing" className="text-link"><T en="Full price list" ta="முழு விலைப் பட்டியல்" /> →</Link></p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── R3 neon arc ───────── */
const arcBack = ["gta6", "wwe2k26", "forza5", "tekken7", "re9"];
const arcFront = ["tlou2", "mk1", "yotei", "fc26"];
const byId = (id: string) => games.find((g) => g.id === id)!;

export function NeonArc() {
  return (
    <section className="section spotlight carbon" data-anim style={{ paddingBottom: 0, overflow: "hidden" }} aria-labelledby="arc-title">
      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <p className="eyebrow reveal"><T {...m.arc.eyebrow} /></p>
        <h2 id="arc-title" className="display section-title reveal" style={{ marginTop: 14 }}>
          <T {...m.arc.title(<CountUp to={totalGames} />)} />
        </h2>
        <p className="lead reveal" style={{ margin: "18px auto 0" }}><T {...m.arc.lead} /></p>
      </div>

      <div className="arc reveal">
        <div className="rings" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ "--i": i } as CSSProperties} />)}
        </div>
        <svg className="circuit" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <g fill="none" stroke="#ff3b5c" strokeWidth="1.2" opacity="0.6">
            <path d="M0 520 H240 L300 460 H420" />
            <path d="M0 600 H180 L230 650 H380" />
            <path d="M1200 520 H960 L900 460 H780" />
            <path d="M1200 600 H1020 L970 650 H820" />
            <path d="M560 720 V600 L600 560 L640 600 V720" opacity="0.5" />
          </g>
          <g fill="#ff3b5c">
            <circle cx="420" cy="460" r="3" /><circle cx="380" cy="650" r="3" />
            <circle cx="780" cy="460" r="3" /><circle cx="820" cy="650" r="3" />
          </g>
        </svg>
        {arcBack.map((id, i) => (
          <Link key={id} href={`/book?game=${id}`} className="cv" aria-label={`Book ${byId(id).title}`} style={{ "--a": `${(i - 2) * 20}deg`, "--r": "var(--r1)" } as CSSProperties}>
            <div className="inner neon-frame"><Cover game={byId(id)} fs={13} showConsole={false} sizes="(max-width: 560px) 72px, 132px" /></div>
          </Link>
        ))}
        {arcFront.map((id, i) => (
          <Link key={id} href={`/book?game=${id}`} className="cv" aria-label={`Book ${byId(id).title}`} style={{ "--a": `${(i - 1.5) * 20}deg`, "--r": "var(--r2)", zIndex: 3 } as CSSProperties}>
            <div className="inner neon-frame"><Cover game={byId(id)} fs={13} showConsole={false} sizes="(max-width: 560px) 72px, 132px" /></div>
          </Link>
        ))}
        <div className="pad-base" aria-hidden />
        <div className="pad" aria-hidden><Controller /></div>
      </div>
    </section>
  );
}

/* ───────── tournaments + ranks ───────── */
const seeds = [[1, 12], [4, 60], [2, 108], [3, 156]] as const;
function Tx({ msg, ...p }: { msg: { en: string; ta: string } } & React.SVGProps<SVGTextElement>) {
  return (
    <text {...p}>
      <tspan className="t" lang="en">{msg.en}</tspan>
      <tspan className="t" lang="ta">{msg.ta}</tspan>
    </text>
  );
}

export function Tournaments() {
  return (
    <section id="tournaments" className="section" aria-labelledby="tour-title">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow"><T {...m.tour.eyebrow} /></p>
            <h2 id="tour-title" className="display section-title" style={{ marginTop: 14 }}><T {...m.tour.title} /></h2>
          </div>
          <p className="lead"><T {...m.tour.lead} /></p>
        </div>

        <div className="tour-grid">
          <TourCard />
          <RankCard id="ranks" />
        </div>
        <p className="see-all"><Link href="/tournaments" className="text-link"><T en="Tournament hub" ta="போட்டி மையம்" /> →</Link> · <Link href="/ranks" className="text-link"><T en="Wall of Fame" ta="புகழ் சுவர்" /> →</Link></p>
      </div>
    </section>
  );
}

/** Next-season card with the bracket preview (home + /tournaments). */
export function TourCard() {
  return (
    <div className="tour-card neon-frame glow-card reveal">
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <span className="chip chip-red"><Trophy size={13} aria-hidden /> FIFA 26 · 1v1</span>
        <span className="chip"><T {...m.tour.entry} /></span>
        <span className="chip"><T {...m.tour.players} /></span>
      </div>
      <h3 className="display" style={{ fontSize: "clamp(1.8rem,3.6vw,2.8rem)", marginTop: 18 }}><T {...m.tour.next} /></h3>
      <p style={{ color: "var(--text-secondary)", marginTop: 10, lineHeight: 1.6, maxWidth: "52ch" }}><T {...m.tour.body} /></p>
      <svg className="bracket" viewBox="0 0 560 192" role="img" aria-label="Bracket: four seeds, two semi-finals, one grand final">
        <g fill="none" stroke="#2e2e33" strokeWidth="2">
          <path d="M150 28 H190 V52 H230" /><path d="M150 76 H190 V52" />
          <path d="M150 124 H190 V148 H230" /><path d="M150 172 H190 V148" />
          <path d="M370 52 H400 V100 H430" /><path d="M370 148 H400 V100" />
        </g>
        {seeds.map(([n, y]) => (
          <g key={n}>
            <rect x="0" y={y} width="150" height="32" rx="8" fill="#18181b" stroke="#2e2e33" />
            <Tx msg={m.tour.seed(n) as { en: string; ta: string }} x="14" y={y + 21} fill="#b4b4b8" fontSize="14" />
          </g>
        ))}
        {[36, 132].map((y) => (
          <g key={y}>
            <rect x="230" y={y} width="140" height="32" rx="8" fill="#18181b" stroke="#2e2e33" />
            <Tx msg={m.tour.semi} x="244" y={y + 21} fill="#a1a1a8" fontSize="14" />
          </g>
        ))}
        <rect x="430" y="82" width="130" height="36" rx="10" fill="rgba(255,59,92,.14)" stroke="#ff3b5c" />
        <Tx msg={m.tour.final} x="442" y="105" fill="#ff8da1" fontSize="13" fontWeight="700" />
      </svg>
      <a href={site.whatsapp} className="btn btn-cta" style={{ marginTop: 24 }}><Ticket size={17} aria-hidden /> <T {...m.tour.notify} /></a>
    </div>
  );
}

/** Team ranks podium (home + /tournaments). */
export function RankCard({ id }: { id?: string }) {
  const [first, second, third, fourth] = teams;
  return (
    <div id={id} className="card glow-card reveal" style={{ padding: "clamp(22px,3vw,34px)", "--d": "120ms" } as CSSProperties}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 className="eyebrow" style={{ letterSpacing: "0.2em" }}><T {...m.tour.ranks} /></h3>
        <Medal size={20} color="var(--yellow)" aria-hidden />
      </div>
      <ol className="podium" aria-label="Top three teams">
        {[{ t: second, p: "p2", r: 2 }, { t: first, p: "p1", r: 1 }, { t: third, p: "p3", r: 3 }].map(({ t, p, r }) => (
          <li key={t.name} className={`step ${p}`} value={r}>
            <div className="rank" style={{ color: r === 1 ? "var(--yellow)" : "var(--text-primary)" }}>#{r}</div>
            <div style={{ fontWeight: 700, fontSize: 14, marginTop: 4 }}>{t.name}</div>
            <div style={{ color: "var(--text-secondary)", fontSize: 13 }}><T {...m.tour.wins(t.wins)} /></div>
          </li>
        ))}
      </ol>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 6px", borderTop: "1px solid var(--border)", marginTop: 16, color: "var(--text-secondary)" }}>
        <span>#4 · {fourth.name}</span>
        <span><T {...m.tour.wins(fourth.wins)} /></span>
      </div>
      <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 6 }}><T {...m.tour.rankedBy} /></p>
    </div>
  );
}

/* ───────── stats band ───────── */
export function Stats() {
  return (
    <div className="container">
      <div className="stats reveal">
        <div><b>{site.foundedYear}</b><span className="stat-label"><T {...m.stats.since} /></span></div>
        <div><b><CountUp to={totalGames} suffix="+" /></b><span className="stat-label"><T {...m.stats.games} /></span></div>
        <div><b><CountUp to={10} /></b><span className="stat-label"><T {...m.stats.stations} /></span></div>
        <div><b><CountUp to={4} /></b><span className="stat-label"><T {...m.stats.gens} /></span></div>
      </div>
    </div>
  );
}

/* ───────── parties ───────── */
const confetti = [
  { l: "8%", t: "18%", w: 14, h: 6, c: "var(--yellow)", r: "40deg", d: "0s" },
  { l: "88%", t: "14%", w: 10, h: 10, c: "var(--red)", r: "-30deg", d: "-2s" },
  { l: "78%", t: "72%", w: 16, h: 6, c: "var(--blue)", r: "60deg", d: "-4s" },
  { l: "52%", t: "8%", w: 8, h: 8, c: "var(--success)", r: "20deg", d: "-1s" },
  { l: "94%", t: "46%", w: 12, h: 5, c: "var(--yellow)", r: "-50deg", d: "-3s" },
];
export function Party() {
  return (
    <section id="parties" className="section" style={{ paddingTop: 0 }} aria-labelledby="party-title" data-anim>
      <div className="container">
        <div className="party reveal">
          {confetti.map((c, i) => (
            <span key={i} className="confetti" aria-hidden style={{ left: c.l, top: c.t, width: c.w, height: c.h, background: c.c, animationDelay: c.d, "--rot": c.r } as CSSProperties} />
          ))}
          <div style={{ position: "relative", maxWidth: 640 }}>
            <span className="chip chip-yellow"><Cake size={14} aria-hidden /> <T {...m.party.chip} /></span>
            <h2 id="party-title" className="display section-title" style={{ marginTop: 18 }}><T {...m.party.title} /></h2>
            <p className="lead" style={{ marginTop: 14 }}><T {...m.party.lead} /></p>
            <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
              <Link href="/parties" className="btn btn-cta btn-lg"><Cake size={18} aria-hidden /> <T en="Plan your party" ta="பார்ட்டியைத் திட்டமிடுங்கள்" /></Link>
              <a href={site.whatsapp} className="btn btn-ghost btn-lg"><MessageCircle size={18} aria-hidden /> <T {...m.cta.whatsapp} /></a>
              <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="btn btn-frost btn-lg"><Phone size={18} aria-hidden /> <T {...m.cta.call} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── gallery: the business's own photos ───────── */
export function Gallery() {
  return (
    <section id="gallery" className="section" style={{ paddingTop: 0 }} aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow"><T {...m.gallery.eyebrow} /></p>
            <h2 id="gallery-title" className="display section-title" style={{ marginTop: 14 }}><T {...m.gallery.title} /></h2>
          </div>
          <p className="lead"><T {...m.gallery.lead} /></p>
        </div>
        <div className="gallery">
          {lounge.map((ph, i) => (
            <figure key={ph.src} className={`gallery-item g${i + 1} reveal`} style={{ "--d": `${i * 80}ms` } as CSSProperties}>
              <Image src={ph.src} alt={ph.en} fill sizes={i === 0 ? "(max-width: 760px) 100vw, 75vw" : "(max-width: 760px) 50vw, 25vw"} style={{ objectFit: "cover" }} />
              <figcaption><T en={ph.en} ta={ph.ta} /></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── visit ───────── */
export function Visit() {
  return (
    <section id="visit" className="section" style={{ paddingTop: 0 }} aria-labelledby="visit-title">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow"><T {...m.visit.eyebrow} /></p>
            <h2 id="visit-title" className="display section-title" style={{ marginTop: 14 }}><T {...m.visit.title} /></h2>
          </div>
        </div>
        <div className="visit-grid">
          <div className="map reveal">
            <iframe src={site.mapEmbed} title="Map to KarthiPlayZone" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="card reveal" style={{ padding: "clamp(22px,3vw,34px)", "--d": "120ms" } as CSSProperties}>
            <figure className="storefront">
              <Image src={storefront.src} alt="KarthiPlayZone building on Bharathiyar Road, Karaikal" fill sizes="(max-width: 960px) 90vw, 440px" style={{ objectFit: "cover", objectPosition: "50% 25%" }} />
              <figcaption><T {...m.visit.storefront} /></figcaption>
            </figure>
            <OpenStatus />
            <div style={{ marginTop: 14 }}>
              <div className="info-row"><MapPin size={20} color="var(--red)" style={{ flex: "none" }} aria-hidden /><address style={{ fontStyle: "normal" }}>{site.address}</address></div>
              <div className="info-row"><Clock size={20} color="var(--red)" style={{ flex: "none" }} aria-hidden /><span><T {...m.visit.hours} /><br /><small style={{ color: "var(--text-muted)", fontSize: 13 }}><T {...m.visit.slots} /></small></span></div>
              <div className="info-row"><Phone size={20} color="var(--red)" style={{ flex: "none" }} aria-hidden /><span>{site.phones.map((p) => <a key={p} className="tap" href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>)}</span></div>
              <div className="info-row"><Mail size={20} color="var(--red)" style={{ flex: "none" }} aria-hidden /><a className="tap" href={`mailto:${site.email}`}>{site.email}</a></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 18 }}>
              <a href={site.whatsapp} className="btn btn-cta"><MessageCircle size={17} aria-hidden /> <T {...m.cta.whatsapp} /></a>
              <a href={site.maps} className="btn btn-ghost"><MapPin size={17} aria-hidden /> <T {...m.cta.directions} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── footer ───────── */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p style={{ marginTop: 16, lineHeight: 1.6, maxWidth: "36ch" }}><T {...m.footer.blurb} /></p>
          </div>
          <nav aria-label="Play">
            <h2 className="footer-h"><T {...m.footer.play} /></h2>
            <ul>
              <li><Link href="/games"><T {...m.nav.games} /></Link></li>
              <li><Link href="/pricing"><T {...m.footer.pricing} /></Link></li>
              <li><Link href="/stations"><T {...m.footer.stations} /></Link></li>
              <li><Link href="/parties"><T en="Parties" ta="பார்ட்டிகள்" /></Link></li>
              <li><Link href="/book"><T {...m.cta.bookSlot} /></Link></li>
            </ul>
          </nav>
          <nav aria-label="Community">
            <h2 className="footer-h"><T {...m.footer.community} /></h2>
            <ul>
              <li><Link href="/tournaments"><T {...m.nav.tournaments} /></Link></li>
              <li><Link href="/ranks"><T {...m.tour.ranks} /></Link></li>
              <li><Link href="/about"><T {...m.nav.about} /></Link></li>
              <li><a href={site.instagram} rel="noopener">Instagram</a></li>
              <li><a href={site.facebook} rel="noopener">Facebook</a></li>
            </ul>
          </nav>
          <nav aria-label="Help">
            <h2 className="footer-h"><T {...m.footer.help} /></h2>
            <ul>
              <li><Link href="/contact"><T {...m.footer.contact} /></Link></li>
              <li><Link href="/faq"><T en="FAQ" ta="கேள்விகள்" /></Link></li>
              <li><Link href="/services"><T en="Sales & service" ta="விற்பனை & சர்வீஸ்" /></Link></li>
              <li><Link href="/terms"><T {...m.footer.terms} /></Link></li>
              <li><Link href="/privacy"><T {...m.footer.privacy} /></Link></li>
              <li><Link href="/refunds"><T {...m.footer.refunds} /></Link></li>
            </ul>
          </nav>
        </div>
        <div className="giant" aria-hidden>PLAYZONE</div>
        <p style={{ marginTop: 24, fontSize: 13, color: "var(--text-muted)", textAlign: "center" }}>
          © KarthiPlayZone, Karaikal · <T {...m.footer.tm} />
        </p>
      </div>
    </footer>
  );
}
