"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Clock, Info, Pause, Play, Users, Zap } from "lucide-react";
import Image from "next/image";
import { games, stations, streakOffer, totalGames, type ConsoleId } from "@/lib/data";
import { m } from "@/lib/messages";
import { OpenStatus, useDemoStations, useReducedMotion } from "./client";
import { Cover, KeyArt, T } from "./ui";

/* ───────── live strip ───────── */
export function LiveStrip() {
  const st = useDemoStations(stations.length);
  const free = st?.filter((s) => s.state === "free").length;
  return (
    <div className="container live-strip">
      <div className="live-inner glass">
        <div className="live-stat">
          <span className="live-dot green" aria-hidden />
          <strong>{free ?? "–"}</strong>
          <span><T {...m.live.free(stations.length)} /></span>
          <span className="chip chip-xs" title="Preview only"><Info size={12} aria-hidden /> <T {...m.live.sample} /></span>
        </div>
        <div className="meter" aria-hidden>
          {stations.map((s, i) => (
            <i key={s.code} className={st ? (st[i].state === "free" ? "free" : "busy") : ""} />
          ))}
        </div>
        <OpenStatus />
        <Link href="/stations" className="btn btn-ghost btn-sm">
          <T {...m.live.seeStations} /> <ChevronRight size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}

/* ───────── R2 game stage ───────── */
const tabs: ("All" | ConsoleId)[] = ["All", "PS5", "PS4", "PS3", "PS2"];
const AUTO_MS = 7000;

export function GameStage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [idx, setIdx] = useState(0);
  const [hovering, setHovering] = useState(false); // mouse over or keyboard focus inside
  const [stopped, setStopped] = useState(false); // user pressed pause or touched the carousel
  const reduced = useReducedMotion();
  const list = useMemo(() => (tab === "All" ? games : games.filter((g) => g.console === tab)), [tab]);
  const active = list[Math.min(idx, list.length - 1)];
  const autoplay = !reduced && !stopped && !hovering && list.length > 1;

  useEffect(() => {
    if (!autoplay) return;
    const id = setTimeout(() => setIdx((i) => (i + 1) % list.length), AUTO_MS);
    return () => clearTimeout(id);
  }, [idx, autoplay, list.length]);

  const railRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Scroll only the rail horizontally; never move the page.
    const rail = railRef.current;
    const tile = document.getElementById(`tile-${active.id}`);
    if (!rail || !tile) return;
    const left = tile.offsetLeft - rail.offsetLeft - 24;
    if (left < rail.scrollLeft || left + tile.offsetWidth > rail.scrollLeft + rail.clientWidth) {
      rail.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    }
  }, [active.id, reduced]);

  const go = (d: number) => setIdx((i) => (i + d + list.length) % list.length);

  return (
    <section
      id="games"
      className="stage"
      data-anim
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHovering(false)}
      onPointerDown={(e) => e.pointerType === "touch" && setStopped(true)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      aria-roledescription="carousel"
      aria-labelledby="games-title"
    >
      {/* only the current game's art is mounted; it fades in on change (keeps image downloads to one at a time) */}
      <div key={active.id} className="stage-art on" aria-hidden>
        <KeyArt game={active} />
      </div>
      <div className="stage-scrim" />

      <div className="container stage-top">
        <div>
          <h2 id="games-title" className="eyebrow"><T {...m.stage.eyebrow} /></h2>
          <p className="stage-sub"><span><T {...m.stage.sub(totalGames)} /></span><Link href="/games" className="text-link"><T en="Browse all" ta="அனைத்தையும் பாருங்கள்" /> →</Link></p>
        </div>
        <div className="dock glass" role="group" aria-label="Filter by console">
          {tabs.map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setIdx(0); }}>
              {t === "All" ? <T {...m.stage.all} /> : t}
            </button>
          ))}
        </div>
      </div>

      <div className="container stage-info" aria-live={autoplay ? "off" : "polite"}>
        <div key={active.id} className="swap">
          {/* phones: the cover sits in the column instead of the floating poster, so nothing overlaps */}
          <div className="stage-cover-m" aria-hidden><Cover game={active} sizes="150px" /></div>
          <div className="meta" style={{ marginTop: 0 }}>
            <span className="chip">{active.console}</span>
            <span className="chip">{active.genre}</span>
            {active.tag === "premium" && <span className="chip chip-yellow"><T {...m.stage.premium} /></span>}
            {active.tag === "new" && <span className="chip chip-red"><T {...m.stage.newArrival} /></span>}
            {active.tag === "popular" && <span className="chip chip-green"><T {...m.stage.popular} /></span>}
          </div>
          <h3 className="display">{active.title}</h3>
          <div className="meta meta-stats">
            <span className="chip"><Zap size={13} aria-hidden /> <T {...m.stage.perHour(active.pricePerHour)} /></span>
            <span className="chip"><Users size={13} aria-hidden /> <T {...m.stage.players(active.players)} /></span>
            <span className="chip"><Clock size={13} aria-hidden /> <T {...m.stage.slots} /></span>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <Link href={`/book?game=${active.id}`} className="btn btn-cta"><Zap size={17} aria-hidden /> <T {...m.cta.bookSlot} /></Link>
            <div className="stage-controls">
              <button className="icon-btn glass" aria-label="Previous game" onClick={() => go(-1)}><ChevronLeft size={20} aria-hidden /></button>
              <button className="icon-btn glass" aria-label="Next game" onClick={() => go(1)}><ChevronRight size={20} aria-hidden /></button>
              {!reduced && (
                <button className="icon-btn glass" aria-label={stopped ? "Start auto-play" : "Pause auto-play"} aria-pressed={stopped} onClick={() => setStopped((s) => !s)}>
                  {stopped ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="rail" role="tablist" aria-label="Games" ref={railRef}>
        {list.map((g, i) => (
          <button
            key={g.id}
            id={`tile-${g.id}`}
            role="tab"
            aria-selected={g.id === active.id}
            className={`tile ${g.id === active.id ? "active" : ""}`}
            style={{ "--dur": `${AUTO_MS}ms` } as CSSProperties}
            onClick={() => setIdx(i)}
          >
            <div className="tile-cover"><Cover game={g} fs={g.id === active.id ? 18 : 13} sizes="300px" /></div>
            {autoplay && (
              <div className="tile-info" aria-hidden>
                <div className="bar"><i /></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ───────── streak calculator ───────── */
export function StreakCalc() {
  const [hours, setHours] = useState(3);
  const start = 14; // 2 PM
  const regular = streakOffer.rate * hours;
  const off = streakOffer.offPerHour * hours;
  const pay = regular - off;
  const label = (h: number) => `${((h + 11) % 12) + 1} ${h < 12 ? "AM" : "PM"}`;

  return (
    <div className="calc neon-frame glow-card reveal">
      <span className="chip chip-red"><span className="live-dot" aria-hidden /> <T {...m.calc.chip} /></span>
      <h3 className="display" style={{ fontSize: "clamp(1.8rem,3.6vw,2.8rem)", marginTop: 16 }}><T {...m.calc.title} /></h3>
      <p className="lead" style={{ marginTop: 10 }}><T {...m.calc.lead} /></p>

      <div className="hours" role="group" aria-label="Choose consecutive hours">
        {Array.from({ length: 8 }, (_, i) => (
          <button key={i} className={i < hours ? "on" : ""} aria-pressed={i < hours} onClick={() => setHours(i + 1)} aria-label={`${label(start + i)}, ${i + 1} hour${i ? "s" : ""} in a row`}>
            {label(start + i)}
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor="calc-hours"><T {...m.calc.hoursLabel} /></label>
      <input id="calc-hours" className="kpz-range" type="range" min={1} max={8} value={hours} onChange={(e) => setHours(Number(e.target.value))} />

      <div className="totals" aria-live="polite">
        <div><span><T {...m.calc.regular} /></span><b className="strike">₹{regular.toLocaleString("en-IN")}</b></div>
        <div><span><T {...m.calc.save} /></span><b style={{ color: "var(--success)" }}>₹{off.toLocaleString("en-IN")}</b></div>
        <div style={{ borderColor: "rgba(255,194,51,.5)" }}><span><T {...m.calc.pay} /></span><b style={{ color: "var(--yellow)" }}>₹{pay.toLocaleString("en-IN")}</b></div>
      </div>
      <Link href={`/book?game=${streakOffer.gameId}&hours=${hours}`} className="btn btn-cta" style={{ marginTop: 22, width: "100%" }}>
        <Zap size={17} aria-hidden /> <T {...m.calc.book(hours, pay)} />
      </Link>
    </div>
  );
}

/* ───────── stations ───────── */
export function StationGrid() {
  const st = useDemoStations(stations.length);
  return (
    <>
      <p className="sample-note"><Info size={14} aria-hidden /> <T {...m.live.sampleNote} /></p>
      <div className="stations">
        {stations.map((s, i) => {
          const v = st?.[i];
          const color = !v ? "var(--text-muted)" : v.state === "free" ? "var(--success)" : v.state === "playing" ? "var(--warning)" : "var(--danger)";
          const text = !v ? null : v.state === "free" ? m.stations.free : v.state === "playing" ? m.stations.playing(v.until) : m.stations.booked(v.at);
          return (
            <Link
              key={s.code}
              href={`/book?game=${s.gameId}&station=${s.code}`}
              className="station glow-card reveal"
              style={{ "--c1": s.c1, "--c2": s.c2, "--d": `${(i % 5) * 70}ms` } as CSSProperties}
            >
              <Image className="station-img" src={games.find((g) => g.id === s.gameId)!.cover!} alt="" fill sizes="(max-width: 560px) 50vw, 260px" />
              <span className="station-shade" aria-hidden />
              <span className="num" aria-hidden>{s.code}</span>
              <span className="chip chip-xs" style={{ position: "relative", zIndex: 1, alignSelf: "flex-start" }}>PS5 · {s.code}</span>
              <div style={{ position: "relative", zIndex: 1 }}>
                <h3 className="display station-name">{s.name}</h3>
                <span className="status" style={{ color, marginTop: 8 }}>
                  <i style={{ background: color, boxShadow: `0 0 8px ${color}` }} aria-hidden /> {text ? <T {...text} /> : "…"}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
