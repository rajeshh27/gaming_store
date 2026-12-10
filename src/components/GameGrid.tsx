import Link from "next/link";
import type { CSSProperties } from "react";
import type { Game } from "@/lib/data";
import { m } from "@/lib/messages";
import { Cover, T } from "./ui";

const tagMsg = { premium: m.stage.premium, new: m.stage.newArrival, popular: m.stage.popular } as const;

const cover = (g: Game) => (
  <div className="game-card-cover">
    <Cover game={g} sizes="(max-width: 560px) 46vw, (max-width: 1100px) 30vw, 220px" />
    {g.tag && <span className={`chip chip-xs game-tag tag-${g.tag}`}><T {...tagMsg[g.tag]} /></span>}
  </div>
);

/** Grid of game cards linking to each game's page. */
export function GameGrid({ list }: { list: Game[] }) {
  return (
    <ul className="game-grid">
      {list.map((g, i) => (
        <li key={g.id} style={{ "--d": `${Math.min(i, 8) * 25}ms` } as CSSProperties}>
          {/* prefetch: resolves this game's page (not just the shared shell) while the card is on screen */}
          <Link href={`/games/${g.id}`} className="game-card" prefetch>
            {cover(g)}
            <span className="game-card-title">{g.title}</span>
            <span className="game-card-meta">
              <span className="console-badge">{g.console}</span>
              <span>{g.genre}</span>
              <b><T {...m.stage.perHour(g.pricePerHour)} /></b>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
