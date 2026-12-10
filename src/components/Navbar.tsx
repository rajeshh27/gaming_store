"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { site } from "@/lib/data";
import { m } from "@/lib/messages";
import { LangToggle } from "./client";
import { Logo, T } from "./ui";

const primary = [
  { href: "/", msg: m.nav.home },
  { href: "/games", msg: m.nav.games },
  { href: "/pricing", msg: m.nav.pricing },
  { href: "/tournaments", msg: m.nav.tournaments },
  { href: "/ranks", msg: m.nav.ranks },
  { href: "/about", msg: m.nav.about },
];
// The mobile sheet also lists the secondary pages.
const more = [
  { href: "/stations", msg: { en: "Stations", ta: "ஸ்டேஷன்கள்" } },
  { href: "/parties", msg: { en: "Parties", ta: "பார்ட்டிகள்" } },
  { href: "/services", msg: { en: "Sales & service", ta: "விற்பனை & சர்வீஸ்" } },
  { href: "/faq", msg: { en: "FAQ", ta: "கேள்விகள்" } },
  { href: "/contact", msg: { en: "Contact", ta: "தொடர்பு" } },
];

/** True when `href` is the current section (a game page counts as Games). */
export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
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
          <Link href="/" className="nav-logo" aria-label={`${site.name} home`}><Logo dark /></Link>
          <nav className="nav-links" aria-label="Primary">
            {primary.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined}><T {...l.msg} /></Link>
            ))}
          </nav>
          <div className="nav-right">
            <LangToggle />
            <Link href="/book" className="btn btn-cta btn-sm nav-book" aria-current={pathname === "/book" ? "page" : undefined}><Zap size={16} strokeWidth={2.5} aria-hidden /> <T {...m.cta.bookSlot} /></Link>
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
          {primary.map((l, i) => (
            <Link key={l.href} href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
              <span aria-hidden style={{ color: "var(--text-muted)", fontSize: 14, marginRight: 14, fontWeight: 500 }}>0{i + 1}</span>
              <T {...l.msg} />
            </Link>
          ))}
        </nav>
        <nav className="sheet-more" aria-label="More pages" onClick={() => setOpen(false)}>
          {more.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined}><T {...l.msg} /></Link>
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
