"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { m } from "@/lib/messages";
import { LangToggle } from "./client";
import { Logo, T } from "./ui";

// Absolute links so the nav also works from /book and the legal pages.
const left = [
  { href: "/#top", msg: m.nav.home },
  { href: "/#games", msg: m.nav.games },
  { href: "/#offers", msg: m.nav.pricing },
];
const right = [
  { href: "/#tournaments", msg: m.nav.tournaments },
  { href: "/#ranks", msg: m.nav.ranks },
  { href: "/#visit", msg: m.nav.about },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const close = () => {
    setOpen(false);
    openBtn.current?.focus();
  };

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <Link href="/#top" className="nav-logo"><Logo dark /></Link>
          <nav className="nav-links" aria-label="Primary">
            {[...left, ...right].map((l) => (
              <Link key={l.href} href={l.href}><T {...l.msg} /></Link>
            ))}
          </nav>
          <div className="nav-right">
            <LangToggle />
            <Link href="/book" className="btn btn-cta btn-sm nav-book"><Zap size={16} strokeWidth={2.5} aria-hidden /> <T {...m.cta.bookSlot} /></Link>
            <button ref={openBtn} className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* inert when closed: invisible links are removed from Tab order and screen readers */}
      <div id="mobile-menu" className={`mobile-sheet ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <Logo />
          <button ref={closeBtn} className="icon-btn glass" aria-label="Close menu" onClick={close}><X size={20} aria-hidden /></button>
        </div>
        <nav onClick={() => setOpen(false)}>
          {[...left, ...right].map((l, i) => (
            <Link key={l.href} href={l.href}>
              <span aria-hidden style={{ color: "var(--text-muted)", fontSize: 14, marginRight: 14, fontWeight: 500 }}>0{i + 1}</span>
              <T {...l.msg} />
            </Link>
          ))}
        </nav>
        <div style={{ marginTop: "auto", display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <LangToggle />
          <Link href="/book" className="btn btn-cta" onClick={() => setOpen(false)}><Zap size={18} aria-hidden /> <T {...m.cta.bookSlot} /></Link>
        </div>
      </div>
    </>
  );
}
