import { Suspense } from "react";
import type { Metadata } from "next";
import { GameGrid } from "@/components/GameGrid";
import { GameLibrary } from "@/components/GameLibrary";
import { Page, PageHeader } from "@/components/Page";
import { T } from "@/components/ui";
import { consoleCounts, games, totalGames, type ConsoleId, site } from "@/lib/data";

export const metadata: Metadata = {
  title: `Games — 460+ PS5, PS4, PS3 & PS2 titles | ${site.name} ${site.city}`,
  description: `Browse the ${site.name} game library: GTA VI, FC 26, WWE 2K26, Spider-Man 2 and 460+ more across PS5, PS4, PS3 and PS2. Filter by console, genre and players.`,
  alternates: { canonical: "/games" },
};

export default function GamesPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: "Game library", ta: "கேம் தொகுப்பு" }}
        title={{ en: <>{totalGames}+ games. <em>Pick one.</em></>, ta: <>{totalGames}+ கேம்கள். <em>ஒன்றைத் தேர்ந்தெடுங்கள்.</em></> }}
        lead={{ en: "Featured titles from the library, with console, genre and hourly price. Ask at the counter for anything you don't see.", ta: "தொகுப்பின் சிறப்பு கேம்கள் — கன்சோல், வகை, மணி நேரக் கட்டணத்துடன். இங்கே இல்லாததை கவுண்டரில் கேளுங்கள்." }}
      >
        <ul className="console-counts" aria-label="Games per console">
          {(Object.entries(consoleCounts) as [ConsoleId, number][]).map(([c, n]) => (
            <li key={c}><b>{n}</b> <span>{c}</span></li>
          ))}
        </ul>
      </PageHeader>
      <section className="section page-body" aria-label="Library">
        <div className="container">
          {/* The static grid is the prerendered fallback; filters hydrate from the URL on top of it. */}
          <Suspense fallback={<><div className="lib-skel skeleton" aria-hidden /><p className="lib-count"><T en={`Showing ${games.length} featured games`} ta={`${games.length} சிறப்பு கேம்கள்`} /></p><GameGrid list={games} /></>}>
            <GameLibrary />
          </Suspense>
        </div>
      </section>
    </Page>
  );
}
