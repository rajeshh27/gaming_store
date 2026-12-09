"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Gamepad2, House, Trophy, Users, Zap } from "lucide-react";
import { site } from "@/lib/data";
import { m } from "@/lib/messages";
import { T } from "./ui";

type Lang = "en" | "ta";

/* ───────── language ───────── */
const subscribeLang = (cb: () => void) => {
  window.addEventListener("kpz-lang", cb);
  return () => window.removeEventListener("kpz-lang", cb);
};
const readLang = (): Lang => (document.documentElement.dataset.lang === "ta" ? "ta" : "en");

export function useLang(): [Lang, (l: Lang) => void] {
  // The saved language is applied before paint by the inline script in layout.tsx.
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "en" as Lang);
  const setLang = (l: Lang) => {
    localStorage.setItem("kpz-lang", l);
    document.documentElement.dataset.lang = l;
    document.documentElement.lang = l;
    window.dispatchEvent(new CustomEvent("kpz-lang", { detail: l }));
  };
  return [lang, setLang];
}

export function LangToggle() {
  const [lang, setLang] = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label="Language / மொழி">
      <button aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">EN</button>
      <button aria-pressed={lang === "ta"} onClick={() => setLang("ta")} lang="ta">தமிழ்</button>
    </div>
  );
}

/* ───────── reduced motion ───────── */
const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
}

/* ───────── global effects ───────── */
/**
 * Scroll reveal, cursor glow on .glow-card, and pausing animations of sections that are off-screen.
 * Uses data-* attributes, never className: this runs from the layout before page components hydrate,
 * and changing className there causes a hydration mismatch.
 */
export function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.setAttribute("data-in", ""), io.unobserve(e.target))),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const anim = new IntersectionObserver((entries) => entries.forEach((e) => e.target.toggleAttribute("data-off", !e.isIntersecting)));
    document.querySelectorAll("[data-anim]").forEach((el) => anim.observe(el));

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as Element | null)?.closest?.(".glow-card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--gx", `${e.clientX - r.left}px`);
      card.style.setProperty("--gy", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      anim.disconnect();
      document.removeEventListener("pointermove", move);
    };
  }, []);
  return null;
}

/* ───────── time ───────── */
/** Current IST hour/minute, read after mount only (no Date during render). */
export function useIstNow() {
  const [now, setNow] = useState<{ h: number; m: number } | null>(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
      const mm = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      setNow({ h, m: mm });
    };
    read();
    const id = setInterval(read, 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function OpenStatus() {
  const now = useIstNow();
  if (!now) return <span className="status" style={{ color: "var(--text-muted)" }}>…</span>;
  const open = now.h >= site.openHour && now.h < site.closeHour;
  return (
    <span className="status" style={{ color: open ? "var(--success)" : "var(--danger)" }}>
      <span className={`live-dot ${open ? "green" : ""}`} />
      <T {...(open ? m.live.openNow(site.closeHour) : m.live.closed(site.openHour))} />
    </span>
  );
}

/* ───────── count-up ───────── */
/**
 * The final number is in the server HTML (for search engines and no-JS);
 * it only animates from 0 once the element scrolls into view.
 */
export function CountUp({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, reduced]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ───────── demo station status ───────── */
export type DemoStatus = { state: "free" } | { state: "playing"; until: number } | { state: "booked"; at: number };

/**
 * SAMPLE station status, derived from the current hour so the preview looks alive.
 * Always shown with a "Sample data" label. Replace with GET /api/availability/now (plan Task 3.1).
 */
export function useDemoStations(count: number): DemoStatus[] | null {
  const now = useIstNow();
  if (!now) return null;
  return Array.from({ length: count }, (_, i) => {
    const v = (i * 7 + now.h * 3 + (now.m > 30 ? 1 : 0)) % 10;
    if (v < 4) return { state: "free" };
    if (v < 8) return { state: "playing", until: (now.h + 1 + (v % 2)) % 24 };
    return { state: "booked", at: (now.h + 1) % 24 };
  });
}

/* ───────── mobile dock (R2 icon dock) ───────── */
/** Hides while scrolling down so it never sits on top of what you're reading; returns on scroll up. */
export function MobileDock() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`mdock glass ${hidden ? "hide" : ""}`} aria-label="Quick navigation">
      <Link href="/#top"><House size={20} aria-hidden /><T {...m.nav.home} /></Link>
      <Link href="/#games"><Gamepad2 size={20} aria-hidden /><T {...m.nav.games} /></Link>
      <Link href="/book" className="book"><span className="ic"><Zap size={24} strokeWidth={2.5} aria-hidden /></span><T {...m.nav.book} /></Link>
      <Link href="/#tournaments"><Trophy size={20} aria-hidden /><T {...m.nav.events} /></Link>
      <Link href="/#ranks"><Users size={20} aria-hidden /><T {...m.nav.ranks} /></Link>
    </nav>
  );
}
