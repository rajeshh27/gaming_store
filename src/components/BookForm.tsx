"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { games, site, stations, streakOffer } from "@/lib/data";
import { m } from "@/lib/messages";
import { useLang } from "./client";
import { Cover, KeyArt, T } from "./ui";

/** Interim booking: builds a WhatsApp message until online booking + payment ships (plan Phase 4). */
export function BookForm({ initialGame, initialHours, initialStation }: { initialGame?: string; initialHours?: number; initialStation?: string }) {
  const [lang] = useLang();
  const [gameId, setGameId] = useState(games.some((g) => g.id === initialGame) ? initialGame! : streakOffer.gameId);
  const [hours, setHours] = useState(initialHours && initialHours >= 1 && initialHours <= 8 ? initialHours : 2);
  const [station, setStation] = useState(stations.some((s) => s.code === initialStation) ? initialStation! : "");
  const game = games.find((g) => g.id === gameId)!;

  const regular = game.pricePerHour * hours;
  const discount = game.id === streakOffer.gameId ? streakOffer.offPerHour * hours : 0;
  const total = regular - discount;
  const st = stations.find((s) => s.code === station);

  const text =
    lang === "ta"
      ? `வணக்கம் KPZ! ஸ்லாட் புக் செய்ய விரும்புகிறேன்:\nகேம்: ${game.title} (${game.console})\nமணி நேரம்: ${hours}\nஸ்டேஷன்: ${st ? `${st.code} ${st.name}` : "காலியான எந்த ஸ்டேஷனும்"}\nதோராய விலை: ₹${total}\nதேதி & நேரம்: `
      : `Hi KPZ! I'd like to book a slot:\nGame: ${game.title} (${game.console})\nHours: ${hours}\nStation: ${st ? `${st.code} ${st.name}` : "Any free station"}\nEstimated price: ₹${total}\nDate & time: `;
  const wa = `${site.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <div className="book-grid">
      <div className="book-art card" aria-hidden>
        <KeyArt game={game} poster={false} />
        <div className="book-cover"><Cover game={game} fs={20} sizes="240px" priority /></div>
      </div>

      <form className="card book-form" onSubmit={(e) => e.preventDefault()}>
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

        <a href={wa} className="btn btn-cta btn-lg" style={{ width: "100%" }}>
          <MessageCircle size={18} aria-hidden /> <T {...m.book.send} />
        </a>
        <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="btn btn-ghost" style={{ width: "100%" }}>
          <Phone size={17} aria-hidden /> <T {...m.cta.call} /> · {site.phones[0]}
        </a>
        <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.5 }}><T {...m.book.arrive} /></p>
      </form>
    </div>
  );
}
