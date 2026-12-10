"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { games, genres, type ConsoleId } from "@/lib/data";
import { m } from "@/lib/messages";
import { useLang } from "./client";
import { GameGrid } from "./GameGrid";
import { T } from "./ui";

const consoles: ("all" | ConsoleId)[] = ["all", "PS5", "PS4", "PS3", "PS2"];
type Sort = "popular" | "az" | "price";
const tagRank = { premium: 0, new: 1, popular: 2 } as const;

const t = {
  search: { en: "Search games", ta: "கேம்களைத் தேடுங்கள்" },
  genre: { en: "Genre", ta: "வகை" },
  anyGenre: { en: "All genres", ta: "எல்லா வகைகளும்" },
  players: { en: "Players", ta: "வீரர்கள்" },
  anyPlayers: { en: "Any", ta: "எதுவும்" },
  multi: { en: "Multiplayer", ta: "மல்டிபிளேயர்" },
  sort: { en: "Sort", ta: "வரிசை" },
  popular: { en: "Featured", ta: "சிறப்பு" },
  az: { en: "A–Z", ta: "அ–ஃ (A–Z)" },
  price: { en: "Price", ta: "விலை" },
  clear: { en: "Clear filters", ta: "வடிகட்டிகளை நீக்கு" },
  none: { en: "No games match. Try another search — or ask us, the full library has 460+ titles.", ta: "பொருந்தும் கேம் இல்லை. வேறு தேடலை முயற்சிக்கவும் — முழுத் தொகுப்பில் 460+ கேம்கள் உள்ளன." },
  showing: (n: number, total: number) => ({ en: `Showing ${n} of ${total} featured games`, ta: `${total} சிறப்பு கேம்களில் ${n}` }),
};

/** Reads the initial filters from the URL and writes changes back without a navigation (instant, shareable links). */
export function GameLibrary() {
  const sp = useSearchParams();
  const [lang] = useLang();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [cons, setCons] = useState<"all" | ConsoleId>((consoles as string[]).includes(sp.get("console")?.toUpperCase() ?? "") ? (sp.get("console")!.toUpperCase() as ConsoleId) : "all");
  const [genre, setGenre] = useState(genres.includes(sp.get("genre") ?? "") ? sp.get("genre")! : "");
  const [multi, setMulti] = useState(sp.get("players") === "multi");
  const [sort, setSort] = useState<Sort>((["popular", "az", "price"] as const).find((s) => s === sp.get("sort")) ?? "popular");
  const query = useDeferredValue(q);

  const sync = (next: Record<string, string>) => {
    const p = new URLSearchParams({ q, console: cons === "all" ? "" : cons.toLowerCase(), genre, players: multi ? "multi" : "", sort: sort === "popular" ? "" : sort, ...next });
    for (const [k, v] of [...p]) if (!v) p.delete(k);
    const s = p.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  };

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const out = games.filter(
      (g) =>
        (cons === "all" || g.console === cons) &&
        (!genre || g.genre === genre) &&
        (!multi || g.players !== "1") &&
        (!needle || g.title.toLowerCase().includes(needle) || g.genre.toLowerCase().includes(needle)),
    );
    if (sort === "az") out.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "price") out.sort((a, b) => a.pricePerHour - b.pricePerHour || a.title.localeCompare(b.title));
    else out.sort((a, b) => (a.tag ? tagRank[a.tag] : 9) - (b.tag ? tagRank[b.tag] : 9));
    return out;
  }, [query, cons, genre, multi, sort]);

  const filtered = q || cons !== "all" || genre || multi;
  const reset = () => {
    setQ(""); setCons("all"); setGenre(""); setMulti(false); setSort("popular");
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <>
      <div className="lib-controls">
        <label className="lib-search">
          <Search size={18} aria-hidden />
          <span className="sr-only">{t.search[lang]}</span>
          <input type="search" value={q} placeholder={t.search[lang]} onChange={(e) => { setQ(e.target.value); sync({ q: e.target.value }); }} />
          {q && <button type="button" aria-label="Clear search" onClick={() => { setQ(""); sync({ q: "" }); }}><X size={16} aria-hidden /></button>}
        </label>

        <div className="dock lib-tabs" role="group" aria-label="Console">
          {consoles.map((c) => (
            <button key={c} type="button" aria-pressed={cons === c} onClick={() => { setCons(c); sync({ console: c === "all" ? "" : c.toLowerCase() }); }}>
              {c === "all" ? <T {...m.stage.all} /> : c}
            </button>
          ))}
        </div>

        <div className="lib-row">
          <label className="lib-select">
            <span className="sr-only">{t.genre[lang]}</span>
            <select value={genre} onChange={(e) => { setGenre(e.target.value); sync({ genre: e.target.value }); }}>
              <option value="">{t.anyGenre[lang]}</option>
              {genres.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </label>
          <button type="button" className="lib-toggle" aria-pressed={multi} onClick={() => { setMulti(!multi); sync({ players: multi ? "" : "multi" }); }}>
            <T {...t.multi} />
          </button>
          <label className="lib-select">
            <span className="sr-only">{t.sort[lang]}</span>
            <select value={sort} onChange={(e) => { const v = e.target.value as Sort; setSort(v); sync({ sort: v === "popular" ? "" : v }); }}>
              <option value="popular">{t.sort[lang]}: {t.popular[lang]}</option>
              <option value="az">{t.sort[lang]}: {t.az[lang]}</option>
              <option value="price">{t.sort[lang]}: {t.price[lang]}</option>
            </select>
          </label>
          {filtered && <button type="button" className="lib-clear" onClick={reset}><T {...t.clear} /></button>}
        </div>
      </div>

      <p className="lib-count" aria-live="polite"><T {...t.showing(list.length, games.length)} /></p>
      {list.length ? <GameGrid list={list} /> : <p className="lib-empty card"><T {...t.none} /></p>}
    </>
  );
}
