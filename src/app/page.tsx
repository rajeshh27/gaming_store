import { Hero } from "@/components/Hero";
import { GameStage, LiveStrip, StationGrid } from "@/components/Interactive";
import { Gallery, NeonArc, Offers, Party, Stats, Ticker, Tournaments, Visit } from "@/components/Sections";
import { T } from "@/components/ui";
import { Effects } from "@/components/client";
import { m } from "@/lib/messages";

export default function Home() {
  return (
    <>
      <Ticker />
      <main id="main">
        <Hero />
        <LiveStrip />
        <div style={{ height: "clamp(48px, 8vw, 96px)" }} />
        <GameStage />
        <Offers />
        <NeonArc />

        <section id="stations" className="section" aria-labelledby="stations-title">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow"><T {...m.stations.eyebrow} /></p>
                <h2 id="stations-title" className="display section-title" style={{ marginTop: 14 }}><T {...m.stations.title} /></h2>
              </div>
              <p className="lead"><T {...m.stations.lead} /></p>
            </div>
            <StationGrid />
          </div>
        </section>

        <Stats />
        <Tournaments />
        <Party />
        <Gallery />
        <Visit />
      </main>
      {/* last in the page tree: its effect runs only after this page has hydrated */}
      <Effects />
    </>
  );
}
