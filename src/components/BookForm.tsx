"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { games, site, stations, streakOffer } from "@/lib/data";
import { hourEn, hourTa, m } from "@/lib/messages";
import { useLang } from "./client";
import { Cover, T } from "./ui";

/** Interim booking: builds a WhatsApp message until online booking + payment ships (plan Phase 4). */
export function BookForm({ initialGame, initialHours, initialStation }: { initialGame?: string; initialHours?: number; initialStation?: string }) {
  const [lang] = useLang();
  // Game from the link; otherwise the chosen station's own game; otherwise the featured offer game.
  const [gameId, setGameId] = useState(
    games.some((g) => g.id === initialGame) ? initialGame! : (stations.find((s) => s.code === initialStation)?.gameId ?? streakOffer.gameId),
  );
  const [hours, setHours] = useState(initialHours && initialHours >= 1 && initialHours <= 8 ? initialHours : 2);
  const [station, setStation] = useState(stations.some((s) => s.code === initialStation) ? initialStation! : "");
  const game = games.find((g) => g.id === gameId)!;

  const regular = game.pricePerHour * hours;
  const discount = game.id === streakOffer.gameId ? streakOffer.offPerHour * hours : 0;
  const total = regular - discount;
  const st = stations.find((s) => s.code === station);

  // Date + start time. Bookable slots run 7 AM – 11 PM, so the session must end by 23:00.
  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [tried, setTried] = useState(false);
  // Past dates are blocked when the picker opens (the clock is read on interaction, never during render).
  const setMinToday = (el: HTMLInputElement) => (el.min = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date()));
  const starts = Array.from({ length: 23 - hours - 7 + 1 }, (_, i) => 7 + i);
  const startOk = start !== "" && Number(start) + hours <= 23;
  const hr = (h: number) => (lang === "ta" ? hourTa(h) : hourEn(h));
  const day = date ? new Date(`${date}T00:00`).toLocaleDateString(lang === "ta" ? "ta-IN" : "en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";
  const when = date && startOk ? `${day}, ${hr(Number(start))} – ${hr(Number(start) + hours)}` : "";

  const text =
    lang === "ta"
      ? `வணக்கம் ${site.short}! ஸ்லாட் புக் செய்ய விரும்புகிறேன்:\nதேதி & நேரம்: ${when}\nகேம்: ${game.title} (${game.console})\nமணி நேரம்: ${hours}\nஸ்டேஷன்: ${st ? `${st.code} ${st.name}` : "காலியான எந்த ஸ்டேஷனும்"}\nதோராய விலை: ₹${total}`
      : `Hi ${site.short}! I'd like to book a slot:\nDate & time: ${when}\nGame: ${game.title} (${game.console})\nHours: ${hours}\nStation: ${st ? `${st.code} ${st.name}` : "Any free station"}\nEstimated price: ₹${total}`;
  const wa = `${site.whatsapp}?text=${encodeURIComponent(text)}`;

  /** Book now: date and start time are required, then the booking opens in WhatsApp for staff to confirm. */
  const book = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    const todayIst = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
    if (!date || date < todayIst) {
      setDate(date && date < todayIst ? "" : date);
      return document.getElementById("book-date")?.focus();
    }
    if (!startOk) return document.getElementById("book-start")?.focus();
    window.open(wa, "_blank", "noopener");
  };

  return (
    <div className="book-grid">
      {/* the selected game's cover fills the whole panel */}
      <div className="book-art card">
        {game.cover ? (
          <Image key={game.id} src={game.cover} alt={`${game.title} cover`} fill priority sizes="(max-width: 900px) 100vw, 600px" className="book-photo" />
        ) : (
          <Cover game={game} fs={20} sizes="(max-width: 900px) 100vw, 600px" priority />
        )}
      </div>

      <form className="card book-form" onSubmit={book} noValidate>
        <label className="field">
          <span><T {...m.book.game} /></span>
          <select value={gameId} onChange={(e) => setGameId(e.target.value)}>
            {(["PS5", "PS4", "PS3", "PS2"] as const).map((c) => (
              <optgroup key={c} label={c}>
                {games.filter((g) => g.console === c).map((g) => (
                  <option key={g.id} value={g.id}>{g.title} — ₹{g.pricePerHour}/hr</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>

        <fieldset className="field">
          <legend><T {...m.book.hours} /></legend>
          <div className="seg">
            {Array.from({ length: 8 }, (_, i) => i + 1).map((h) => (
              <button type="button" key={h} aria-pressed={hours === h} onClick={() => setHours(h)}>{h}</button>
            ))}
          </div>
        </fieldset>

        <div className="book-when">
          <div className="field">
            <label htmlFor="book-date"><T en="Date" ta="தேதி" /></label>
            <input
              id="book-date"
              type="date"
              value={date}
              onFocus={(e) => setMinToday(e.currentTarget)}
              onPointerDown={(e) => setMinToday(e.currentTarget)}
              required
              aria-invalid={tried && !date ? true : undefined}
              aria-describedby={tried && !date ? "book-date-err" : undefined}
              onChange={(e) => setDate(e.target.value)}
            />
            {tried && !date && <span id="book-date-err" className="field-err"><T en="Pick a date" ta="தேதியைத் தேர்ந்தெடுங்கள்" /></span>}
          </div>
          <div className="field">
            <label htmlFor="book-start"><T en="Start time" ta="தொடக்க நேரம்" /></label>
            <select
              id="book-start"
              value={start}
              required
              aria-invalid={tried && !startOk ? true : undefined}
              aria-describedby={tried && !startOk ? "book-start-err" : undefined}
              onChange={(e) => setStart(e.target.value)}
            >
              <option value="">—</option>
              {starts.map((h) => <option key={h} value={h}>{hr(h)} – {hr(h + hours)}</option>)}
            </select>
            {tried && !startOk && <span id="book-start-err" className="field-err"><T en={`Pick a start time (play must end by 11 PM)`} ta="தொடக்க நேரத்தைத் தேர்ந்தெடுங்கள் (இரவு 11-க்குள் முடிய வேண்டும்)" /></span>}
          </div>
        </div>

        <label className="field">
          <span><T {...m.book.station} /></span>
          <select value={station} onChange={(e) => setStation(e.target.value)}>
            <option value="">{m.book.any[lang]}</option>
            {stations.map((s) => (
              <option key={s.code} value={s.code}>{s.code} · {s.name}</option>
            ))}
          </select>
        </label>

        <div className="book-total" aria-live="polite">
          <span><T {...m.book.est} /></span>
          <div>
            {discount > 0 && <s className="strike" style={{ marginRight: 10 }}>₹{regular}</s>}
            <b>₹{total.toLocaleString("en-IN")}</b>
          </div>
        </div>

        <div className="book-actions">
          <button type="submit" className="btn btn-cta btn-lg">
            <CalendarCheck size={18} aria-hidden /> <T en="Book now" ta="இப்போதே புக் செய்" />
          </button>
          <a href={site.whatsapp} className="btn btn-ghost btn-lg" target="_blank" rel="noopener">
            <MessageCircle size={18} aria-hidden /> <T {...m.cta.whatsapp} />
          </a>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.5 }}><T {...m.book.arrive} /></p>
      </form>
    </div>
  );
}
