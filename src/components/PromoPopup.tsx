"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, X } from "lucide-react";
import { site } from "@/lib/data";
import { T } from "./ui";

/** Shown once per browser session, 15 s after the visitor first arrives (the timer survives page changes). */
const DELAY_MS = 15_000;
const SEEN_KEY = "kpz-promo-seen";

export function PromoPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      return; // storage blocked: don't risk showing it on every page
    }
    const id = window.setTimeout(() => {
      // Don't interrupt someone who is typing in a form.
      const el = document.activeElement;
      if (el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
        try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
        return;
      }
      setMounted(true);
    }, DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  // Open as a modal once rendered: focus moves into it, Esc closes it, the page behind is inert.
  useEffect(() => {
    if (!mounted) return;
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
    ref.current?.showModal();
  }, [mounted]);

  if (!mounted) return null;
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="promo"
      aria-labelledby="promo-title"
      onClose={() => setMounted(false)}
      // a click on the dimmed backdrop (the dialog element itself, outside the card) closes it
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="promo-card">
        <h2 id="promo-title" className="sr-only">
          <T en={`Offer: 2 hours for ₹50 at ${site.name}`} ta={`சலுகை: ${site.name}-ல் 2 மணி நேரம் ₹50`} />
        </h2>
        <button type="button" className="promo-close" aria-label="Close offer" onClick={close} autoFocus>
          <X size={20} aria-hidden />
        </button>
        <div className="promo-img">
          <Image
            src="/promo/popup.png"
            alt={`${site.name} offer — Play, Enjoy, Repeat. 2 hours ₹50. PC games, racing, VR zone. Come and play now!`}
            fill
            sizes="(max-width: 600px) 86vw, 440px"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="promo-actions">
          <Link href="/book" className="btn btn-cta" onClick={close}><CalendarCheck size={18} aria-hidden /> <T en="Book now" ta="இப்போதே புக் செய்" /></Link>
          <button type="button" className="btn btn-ghost" onClick={close}><T en="Maybe later" ta="பிறகு" /></button>
        </div>
      </div>
    </dialog>
  );
}
