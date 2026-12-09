"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { ArrowUpRight, Gamepad2, Zap } from "lucide-react";
import { games } from "@/lib/data";
import { m } from "@/lib/messages";
import { Controller, Cover, T } from "./ui";

// Fixed positions so server and client render identically.
const embers = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  dur: `${7 + ((i * 13) % 9)}s`,
  delay: `${-((i * 1.7) % 9)}s`,
  dx: `${((i * 29) % 120) - 60}px`,
}));

const gta = games.find((g) => g.id === "gta6")!;
const wwe = games.find((g) => g.id === "wwe2k26")!;

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--mx", "0");
    ref.current?.style.setProperty("--my", "0");
  };

  return (
    <section id="top" ref={ref} className="hero" data-anim onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="hero-bg carbon" aria-hidden>
        <div className="beam" />
        <div className="rings">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ "--i": i } as CSSProperties} />)}
        </div>
        <div className="floor" />
        {embers.map((e, i) => (
          <span key={i} className="ember" style={{ left: e.left, animationDuration: e.dur, animationDelay: e.delay, "--dx": e.dx } as CSSProperties} />
        ))}
        <div className="vignette" />
      </div>

      <div className="container hero-grid">
        <p className="eyebrow hero-eyebrow"><T {...m.hero.eyebrow} /></p>

        <h1 className="display hero-title"><T {...m.hero.title} /></h1>

        <span className="hero-cap l"><T {...m.hero.capL} /></span>
        <div className="hero-pad" aria-hidden>
          <div className="float">
            <div className="tilt"><Controller /></div>
          </div>
          <div className="base" />
        </div>
        <span className="hero-cap r"><T {...m.hero.capR} /></span>

        <Link href="/#offers" className="hero-card glass l">
          <div className="thumb"><Cover game={gta} fs={11} showConsole={false} sizes="(max-width: 900px) 45vw, 84px" priority /></div>
          <div className="meta">
            <span className="chip chip-red chip-xs"><T {...m.hero.offerChip} /></span>
            <strong><T {...m.hero.offerTitle} /></strong>
            <T {...m.hero.offerBody} />
          </div>
          <span className="round-btn" aria-hidden><ArrowUpRight size={18} /></span>
        </Link>

        <div className="hero-cta">
          <div className="row">
            <Link href="/book" className="btn btn-cta btn-lg"><Zap size={18} strokeWidth={2.5} aria-hidden /> <T {...m.cta.bookSlot} /></Link>
            <Link href="/#games" className="btn btn-frost btn-lg"><Gamepad2 size={18} aria-hidden /> <T {...m.cta.exploreGames} /></Link>
          </div>
        </div>

        <Link href="/#tournaments" className="hero-card glass r">
          <div className="thumb"><Cover game={wwe} fs={11} showConsole={false} sizes="(max-width: 900px) 45vw, 84px" priority /></div>
          <div className="meta">
            <span className="chip chip-yellow chip-xs"><T {...m.hero.tourChip} /></span>
            <strong><T {...m.hero.tourTitle} /></strong>
            <T {...m.hero.tourBody} />
          </div>
          <span className="round-btn" aria-hidden><ArrowUpRight size={18} /></span>
        </Link>

        <p className="hero-foot l"><T {...m.hero.footL} /></p>
        <p className="hero-foot r"><T {...m.hero.footR} /></p>
      </div>
    </section>
  );
}
